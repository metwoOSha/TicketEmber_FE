'use client';

import { notFound, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import PageContainer from '@/components/PageContainer/PageContainer';
import Button from '@/components/Button/Button';
import Skeleton from '@/components/Skeleton/Skeleton';
import Barcode from '@/components/TicketCard/Barcode';
import TicketCard from '@/components/TicketCard/TicketCard';
import { useCountdown } from '@/hooks/useCountdown';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useMovie } from '@/hooks/useMovies';
import { useCancelOrder, useOrder, usePayOrder } from '@/hooks/useOrders';
import { formatDay, formatMoney, formatTime } from '@/utils/format';
import { formatSeats } from '@/utils/hall';
import { tmdbImage } from '@/utils/tmdb';
import CheckoutSteps from './CheckoutSteps';
import cls from './Checkout.module.css';

export default function Checkout({ id }: { id: string }) {
    const router = useRouter();
    const { data: order, isPending } = useOrder(id);
    const pay = usePayOrder();
    const cancel = useCancelOrder();
    const { clock, percent, expired } = useCountdown(order?.expiresAt);
    const phone = useMediaQuery('(max-width: 767px)');
    const { data: movie } = useMovie(order?.movieId ?? '', phone);

    // Done, expired or cancelled orders do not belong here
    useEffect(() => {
        if (!order) return;
        if (order.status === 'paid' || order.status === 'expired' || (order.status === 'pending' && expired))
            router.replace(`/result/${id}`);
        else if (order.status === 'cancelled') router.replace('/my-tickets');
    }, [order, expired, id, router]);

    if (isPending) {
        return (
            <PageContainer>
                <div className={cls.grid}>
                    <Skeleton width={480} height={640} radius={6} />
                    <Skeleton width={400} height={560} />
                </div>
            </PageContainer>
        );
    }
    if (!order) notFound();

    const busy = pay.isPending || cancel.isPending;
    const payButton = (
        <Button arrow loading={pay.isPending} disabled={busy} className={cls.pay} onClick={() => pay.mutate({ id })}>
            Continue to payment
        </Button>
    );
    const cancelButton = (
        <button
            type="button"
            className={cls.link}
            disabled={busy}
            onClick={() => cancel.mutate(id, { onSuccess: () => router.push('/my-tickets') })}
        >
            Cancel order
        </button>
    );

    if (phone) {
        const poster = tmdbImage(movie?.posterPath ?? null, 'w185');
        return (
            <PageContainer>
                <div className={cls.phone}>
                    <div className={cls.hold}>
                        <span>Seats held for you</span>
                        <span className={cls.holdClock}>{clock}</span>
                    </div>
                    <div className={cls.head}>
                        <span className={cls.label}>ORDER {order.code}</span>
                        <h1 className={cls.headTitle}>Checkout</h1>
                    </div>
                    <div className={cls.film}>
                        <span
                            className={cls.thumb}
                            style={{ background: `linear-gradient(170deg, ${order.tintColor}, var(--color-page))` }}
                        >
                            {poster && <img src={poster} alt="" />}
                        </span>
                        <span className={cls.filmInfo}>
                            <span className={cls.filmName}>{order.movieTitle}</span>
                            <span className={cls.filmWhen}>
                                {formatDay(order.startsAt)} · {formatTime(order.startsAt)}
                            </span>
                            <span className={cls.filmHall}>{order.hall}</span>
                        </span>
                    </div>
                    <div className={cls.row}>
                        <span className={cls.rowLabel}>Seats</span>
                        <span>{formatSeats(order.seats)}</span>
                    </div>
                    <div className={cls.row + ' ' + cls.rowTotal}>
                        <span className={cls.label}>TOTAL · {order.seats.length} TICKETS</span>
                        <span className={cls.phoneTotal}>{formatMoney(order.totalCents)}</span>
                    </div>
                    <span className={cls.label + ' ' + cls.phoneLabel}>PAYMENT</span>
                    <div className={cls.phoneMethod}>
                        <span>On the FakePay demo page</span>
                        <span className={cls.demo}>No real money</span>
                    </div>
                    <p className={cls.text}>Tickets will be sent to {order.email}</p>
                    <div className={cls.bottom} data-bottom-bar>
                        {payButton}
                        <div className={cls.bottomLinks}>
                            {cancelButton}
                            <span className={cls.hint}>Payments are fake, no real money</span>
                        </div>
                    </div>
                </div>
            </PageContainer>
        );
    }

    return (
        <PageContainer>
            <CheckoutSteps seatsHref={`/seats/${order.sessionId}`} />
            <div className={cls.grid}>
                <TicketCard
                    admit={`ADMIT ${order.seats.length} · ${order.hall.toUpperCase()}`}
                    movieTitle={order.movieTitle}
                    startsAt={order.startsAt}
                    seatsText={formatSeats(order.seats)}
                    bottom={<Barcode code={order.code} />}
                />

                <div className={cls.side}>
                    <span className={cls.label}>SEATS HELD FOR</span>
                    <div className={cls.clock}>{clock}</div>
                    <div className={cls.bar}>
                        <div className={cls.fill} style={{ width: `${percent}%` }} />
                    </div>
                    <p className={cls.text}>After that the order expires and the seats are released.</p>

                    <span className={cls.label + ' ' + cls.gap}>PAYMENT</span>
                    <div className={cls.method}>
                        <span className={cls.methodName}>
                            <i className={cls.dot} />
                            On the FakePay demo page
                        </span>
                        <span className={cls.demo}>No real money</span>
                    </div>
                    <p className={cls.text}>Tickets will be sent to {order.email}</p>

                    <span className={cls.label + ' ' + cls.gap}>TOTAL · {order.seats.length} TICKETS</span>
                    <div className={cls.total}>{formatMoney(order.totalCents)}</div>

                    {payButton}

                    <div className={cls.links}>{cancelButton}</div>
                    <p className={cls.hint}>Demo project: payments are fake, no real money.</p>
                </div>
            </div>
        </PageContainer>
    );
}
