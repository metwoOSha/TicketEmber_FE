'use client';

import dayjs from 'dayjs';
import { notFound, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import PageContainer from '@/components/PageContainer/PageContainer';
import Skeleton from '@/components/Skeleton/Skeleton';
import { useOrder } from '@/hooks/useOrders';
import { formatMoney, formatDay, formatTime } from '@/utils/format';
import { formatSeats } from '@/utils/hall';
import Result, { type ResultStatus } from './Result';

/**
 * The variant comes from the order itself, so a link to this page always tells the truth.
 * ?status=declined is the only thing taken from the URL: a declined payment leaves the order pending.
 */
export default function ResultContainer({ id, status }: { id: string; status: string | undefined }) {
    const router = useRouter();
    const { data: order, isPending } = useOrder(id);

    const variant: ResultStatus | null = !order
        ? null
        : order.status === 'paid'
          ? 'paid'
          : order.status === 'expired' || (order.status === 'pending' && dayjs(order.expiresAt).isBefore(dayjs()))
            ? 'expired'
            : order.status === 'pending' && status === 'declined'
              ? 'declined'
              : null;

    // A pending order without a failed payment belongs on checkout, a cancelled one in the list
    useEffect(() => {
        if (!order || variant) return;
        router.replace(order.status === 'cancelled' ? '/my-tickets' : `/checkout/${id}`);
    }, [order, variant, id, router]);

    if (isPending) {
        return (
            <PageContainer>
                <Skeleton width={480} height={320} />
            </PageContainer>
        );
    }
    if (!order) notFound();
    if (!variant) return null;

    const summary = `${order.movieTitle} · ${formatDay(order.startsAt)} · ${formatTime(order.startsAt)} · ${formatSeats(order.seats)} · ${formatMoney(order.totalCents)} · Order ${order.code}`;

    return <Result status={variant} orderId={id} sessionId={order.sessionId} summary={summary} />;
}
