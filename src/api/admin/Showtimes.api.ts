import { get, patch, post } from '@/api/http';
import { toOrder, toShowtime, type OrderResponse, type ShowtimeResponse } from '@/api/admin/ids';
import type { ShowtimeInput } from '@/types/admin.types';

type ShowtimeWithOrders = { showtime: ShowtimeResponse; orders: OrderResponse[] };

export async function getShowtimes(date: string) {
    return (await get<ShowtimeResponse[]>(`/admin/showtimes?date=${date}`)).map(toShowtime);
}

export async function getShowtimeCounts(dates: string[]): Promise<Record<string, number>> {
    if (dates.length === 0) return {};

    const counts = await get<Record<string, number>>(`/admin/showtimes/counts?from=${dates[0]}&days=${dates.length}`);
    return Object.fromEntries(dates.map((date) => [date, counts[date] ?? 0]));
}

export async function getShowtime(showtimeId: string) {
    const { showtime, orders } = await get<ShowtimeWithOrders>(`/admin/showtimes/${showtimeId}`);
    return { showtime: toShowtime(showtime), orders: orders.map(toOrder) };
}

export async function createShowtime(input: ShowtimeInput) {
    const body = { ...input, movieId: Number(input.movieId), hallId: Number(input.hallId) };
    return toShowtime(await post<ShowtimeResponse>('/admin/showtimes', body));
}

export async function updatePrices({
    showtimeId,
    standardCents,
    premiumCents,
}: {
    showtimeId: string;
    standardCents: number;
    premiumCents: number;
}) {
    return toShowtime(await patch<ShowtimeResponse>(`/admin/showtimes/${showtimeId}/prices`, { standardCents, premiumCents }));
}

export async function cancelShowtime(showtimeId: string) {
    const { showtime } = await post<ShowtimeWithOrders>(`/admin/showtimes/${showtimeId}/cancel`);
    return toShowtime(showtime);
}
