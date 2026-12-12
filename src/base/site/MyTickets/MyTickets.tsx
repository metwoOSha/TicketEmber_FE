'use client';

import dayjs from 'dayjs';
import Link from 'next/link';
import { useState } from 'react';
import Button from '@/components/Button/Button';
import PageContainer from '@/components/PageContainer/PageContainer';
import Skeleton from '@/components/Skeleton/Skeleton';
import { useMovies } from '@/hooks/useMovies';
import { useCancelOrder, useOrders } from '@/hooks/useOrders';
import type { Order } from '@/types/booking.types';
import { getNextDays } from '@/utils/days';
import { tmdbImage } from '@/utils/tmdb';
import TicketRow from './TicketRow/TicketRow';
import cls from './MyTickets.module.css';

export type Tab = 'upcoming' | 'history';
const TABS: { key: Tab; label: string }[] = [
    { key: 'upcoming', label: 'UPCOMING' },
    { key: 'history', label: 'HISTORY' },
];

/** Upcoming: awaiting payment or paid, and the session has not started. Everything else is history. */
const isUpcoming = (o: Order) => (o.status === 'pending' || o.status === 'paid') && dayjs(o.startsAt).isAfter(dayjs());

const SUGGESTIONS = 6;
const [TODAY] = getNextDays(1);

const EMPTY: Record<Tab, { title: string; text: string }> = {
    upcoming: { title: 'No upcoming tickets', text: 'Pick a film and a seat, and your tickets will show up here.' },
    history: { title: 'No past orders yet', text: 'Tickets for sessions you have been to will move here.' },
};

export default function MyTickets({ initialTab }: { initialTab: Tab }) {
    const { data: orders, isPending } = useOrders();
    const { data: showing } = useMovies(TODAY);
    const suggestions = (showing ?? []).slice(0, SUGGESTIONS);
    const cancel = useCancelOrder();
    // The tab is also kept in the URL (without a server round trip), so reload and Back keep it
    const [tab, setTabState] = useState<Tab>(initialTab);
    const setTab = (next: Tab) => {
        setTabState(next);
        window.history.replaceState(null, '', next === 'history' ? '?tab=history' : window.location.pathname);
    };

    const rows = (orders ?? []).filter((o) => (tab === 'upcoming') === isUpcoming(o));

    return (
        <PageContainer>
            <h1 className={cls.title}>My tickets</h1>
            <div className={cls.tabs} role="tablist">
                {TABS.map((t) => (
                    <button
                        key={t.key}
                        type="button"
                        role="tab"
                        aria-selected={tab === t.key}
                        className={cls.tab}
                        onClick={() => setTab(t.key)}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {isPending && <Skeleton height={170} />}
            {rows.map((order) => (
                <TicketRow
                    key={order.id}
                    order={order}
                    cancelling={cancel.isPending && cancel.variables === order.id}
                    onCancel={cancel.mutate}
                />
            ))}
            {!isPending && rows.length === 0 && (
                <div className={cls.empty}>
                    <h2 className={cls.emptyTitle}>{EMPTY[tab].title}</h2>
                    <p className={cls.emptyText}>{EMPTY[tab].text}</p>
                    <Button size="md" href="/">
                        Find a movie
                    </Button>
                </div>
            )}

            {suggestions.length > 0 && (
                <section className={cls.suggest}>
                    <div className={cls.more}>
                        <div>
                            <span className={cls.moreLabel}>NOW SHOWING</span>
                            <span className={cls.moreTitle}>Something else to watch</span>
                        </div>
                        <Link href="/" className={cls.moreLink}>
                            Explore movies →
                        </Link>
                    </div>
                    <div className={cls.cards}>
                        {suggestions.map((movie) => {
                            const poster = tmdbImage(movie.posterPath, 'w342');
                            return (
                                <Link key={movie.id} href={`/movies/${movie.id}`} className={cls.card}>
                                    <span
                                        className={cls.poster}
                                        style={{ background: `linear-gradient(170deg, ${movie.tint[0]}, ${movie.tint[1]})` }}
                                    >
                                        {poster && <img src={poster} alt={`${movie.title} poster`} />}
                                    </span>
                                    <span className={cls.cardTitle}>{movie.title}</span>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )}
        </PageContainer>
    );
}
