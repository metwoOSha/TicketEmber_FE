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

/** The variant comes from the order itself, so a link to this page always tells the truth. */
export default function ResultContainer({ id, justPaid = false }: { id: string; justPaid?: boolean }) {
    const router = useRouter();
    const { data: order, isPending } = useOrder(id, { waitForPayment: justPaid });

    const variant: ResultStatus | null = !order
        ? null
        : order.status === 'paid'
          ? 'paid'
          : order.status === 'expired' || (order.status === 'pending' && dayjs(order.expiresAt).isBefore(dayjs()))
            ? 'expired'
            : null;

    // A pending order belongs on checkout, a cancelled one in the list
    const confirming = justPaid && order?.status === 'pending' && !variant;

    useEffect(() => {
        if (!order || variant || confirming) return;
        router.replace(order.status === 'cancelled' ? '/my-tickets' : `/checkout/${id}`);
    }, [order, variant, confirming, id, router]);

    if (isPending || confirming) {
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
