'use client';

import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import PageContainer from '@/components/PageContainer/PageContainer';
import Notice from '@/components/Notice/Notice';
import { ApiError } from '@/api/http';
import { useCancelOrder, useCreateOrder, useOrders, useUnpaidOrder } from '@/hooks/useOrders';
import { useSeatMap } from '@/hooks/useSeats';
import { useAuthStore } from '@/store/auth.store';
import { useBookingStore } from '@/store/booking.store';
import { formatDay, formatTime } from '@/utils/format';
import { MAX_FIT_ZOOM, MAX_SEATS, SEAT_MAP_EXTRA, STUB_BAR, hallHeight, hallWidth } from '@/utils/hall';
import OrderStub, { type SeatGroup } from './OrderStub/OrderStub';
import SeatLegend from './SeatLegend/SeatLegend';
import SeatMap from './SeatMap/SeatMap';
import SeatsSkeleton from './SeatsSkeleton';
import UnpaidModal from './UnpaidModal/UnpaidModal';
import ZoomControls from './ZoomControls/ZoomControls';
import cls from './Seats.module.css';

export default function Seats({ sessionId }: { sessionId: string }) {
    const router = useRouter();
    const user = useAuthStore((s) => s.user);
    const guest = !user;
    const setSelection = useBookingStore((s) => s.setSelection);

    const { data: map, isPending } = useSeatMap(sessionId);
    const { data: unpaid } = useUnpaidOrder(!guest);
    const { data: orders } = useOrders(!guest);
    const createOrder = useCreateOrder();
    const cancelOrder = useCancelOrder();

    const [selected, setSelected] = useState<string[]>([]);
    const [zoom, setZoom] = useState<number | null>(null);
    const [modalClosed, setModalClosed] = useState(false);
    const [liveCount, setLiveCount] = useState(0);
    const [limitHit, setLimitHit] = useState(false);
    const knownTaken = useRef<Set<string> | null>(null);
    const [space, setSpace] = useState({ width: 0, height: 0 });

    const bodyRef = useCallback((node: HTMLDivElement | null) => {
        if (!node) return;
        const measure = () => {
            const rect = node.getBoundingClientRect();
            const scale = rect.width / node.clientWidth || 1;
            const bar = window.matchMedia('(max-width: 1099px)').matches ? STUB_BAR : 0;
            setSpace({ width: node.clientWidth, height: (window.innerHeight - rect.top - window.scrollY) / scale - SEAT_MAP_EXTRA - bar });
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        window.addEventListener('resize', measure);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, []);

    const layout = map?.layout ?? null;
    const taken = useMemo(() => new Set(map?.taken ?? []), [map]);
    const owned = useMemo(
        () => new Set((orders ?? []).filter((o) => o.status === 'paid' && o.sessionId === sessionId).flatMap((o) => o.seats)),
        [orders, sessionId]
    );

    // Seats that others took while we were looking: drop them from our pick and show a note
    useEffect(() => {
        if (!map) return;
        const prev = knownTaken.current;
        knownTaken.current = new Set(map.taken);
        if (!prev) {
            const held = useBookingStore.getState().selection;
            if (held?.sessionId !== sessionId) return;
            const free = held.seats.filter((id) => !map.taken.includes(id) && id in map.seatIds);
            setSelected(free);
            if (free.length < held.seats.length) setLiveCount(held.seats.length - free.length);
            return;
        }
        const fresh = map.taken.filter((id) => !prev.has(id));
        if (fresh.length) {
            setLiveCount((n) => n + fresh.length);
            setSelected((s) => s.filter((id) => !fresh.includes(id)));
        }
    }, [map, sessionId]);

    if (isPending) {
        return (
            <PageContainer>
                <SeatsSkeleton />
            </PageContainer>
        );
    }
    if (!map || !layout) notFound();

    const kindOf = new Map(layout.rows.flatMap((r) => r.seats).map((s) => [s.id, s.kind]));
    const centsOf = (id: string) => (kindOf.get(id) === 'premium' ? map.premiumCents : map.standardCents);

    const groups: SeatGroup[] = (['standard', 'premium'] as const)
        .map((kind) => {
            const seats = selected.filter((id) => kindOf.get(id) === kind).sort();
            return {
                label: kind === 'standard' ? 'Standard' : layout.premiumLabel,
                seats,
                cents: seats.reduce((sum, id) => sum + centsOf(id), 0),
            };
        })
        .filter((g) => g.seats.length > 0);
    const totalCents = groups.reduce((sum, g) => sum + g.cents, 0);

    const conflictSeat =
        createOrder.error instanceof ApiError && createOrder.error.status === 409 ? (selected.find((id) => taken.has(id)) ?? null) : null;
    const conflictMessage = createOrder.error instanceof ApiError && createOrder.error.status === 409 ? createOrder.error.message : null;

    const fit = Math.min(space.width / hallWidth(layout), space.height / hallHeight(layout));
    const fitZoom = space.width ? Math.min(MAX_FIT_ZOOM, Math.max(space.width < 700 ? 0.8 : 0.4, Math.floor(fit * 20) / 20)) : 1;
    const needsZoom = space.width > 0 && fit < 1;
    const currentZoom = zoom ?? fitZoom;
    const total = layout.rows.reduce((n, r) => n + r.seats.length, 0);
    const free = total - taken.size;

    const started = new Date(map.startsAt).getTime() <= Date.now();

    const toggle = (id: string) => {
        if (started) return;
        createOrder.reset();
        const full = !selected.includes(id) && selected.length >= MAX_SEATS;
        // A 7th seat is not added silently: say why
        setLimitHit(full);
        if (full) return;
        setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    };

    const onContinue = () => {
        const next = { sessionId, movieTitle: map.movieTitle, startsAt: map.startsAt, seats: selected };
        if (guest) {
            setSelection(next);
            router.push(`/login?next=${encodeURIComponent(`/seats/${sessionId}`)}`);
            return;
        }
        setSelection(null);
        createOrder.mutate({ sessionId, seatIds: selected.map((id) => map.seatIds[id]) });
    };

    return (
        <PageContainer>
            <div className={cls.page}>
                <div className={cls.main}>
                    <div className={cls.head}>
                        <Link href={`/movies/${map.movieId}`} className={cls.back}>
                            ← BACK
                        </Link>
                        <h1 className={cls.title}>{map.movieTitle}</h1>
                        <span className={cls.meta}>
                            {formatDay(map.startsAt)} · {formatTime(map.startsAt)} · {map.hall}
                        </span>
                    </div>

                    <div ref={bodyRef} className={cls.body}>
                        <SeatMap
                            layout={layout}
                            taken={taken}
                            owned={owned}
                            selected={selected}
                            flashing={conflictSeat}
                            zoom={currentZoom}
                            standardCents={map.standardCents}
                            premiumCents={map.premiumCents}
                            onToggle={toggle}
                        />
                        {started && (
                            <Notice tone="warning">
                                This session has already started. <Link href={`/movies/${map.movieId}`}>Pick another time</Link>
                            </Notice>
                        )}
                        {conflictMessage && <Notice tone="danger">{conflictMessage} Pick another one.</Notice>}
                        {limitHit && <Notice tone="warning">You can pick up to {MAX_SEATS} seats in one order.</Notice>}
                        {liveCount > 0 && (
                            <Notice tone="warning">
                                {liveCount} {liveCount === 1 ? 'seat was' : 'seats were'} just taken by others
                            </Notice>
                        )}
                        {needsZoom && <ZoomControls zoom={currentZoom} fit={fitZoom} onChange={setZoom} />}
                        <SeatLegend
                            premiumLabel={layout.premiumLabel}
                            hasOwned={owned.size > 0}
                            standardCents={map.standardCents}
                            premiumCents={map.premiumCents}
                            free={free}
                            total={total}
                        />
                    </div>
                </div>

                <OrderStub
                    movieTitle={map.movieTitle}
                    startsAt={map.startsAt}
                    hall={map.hall}
                    groups={groups}
                    totalCents={totalCents}
                    guest={guest}
                    loading={createOrder.isPending}
                    onRemove={toggle}
                    onContinue={onContinue}
                />
            </div>

            {unpaid && !modalClosed && (
                <UnpaidModal
                    order={unpaid}
                    cancelling={cancelOrder.isPending}
                    onCancel={() => cancelOrder.mutate(unpaid.id)}
                    onClose={() => setModalClosed(true)}
                />
            )}
        </PageContainer>
    );
}
