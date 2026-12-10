import type { AdminMovie, AdminOrder, AdminShowtime, Hall, TicketCheck } from '@/types/admin.types';

type WithNumberIds<T, K extends keyof T> = Omit<T, K> & { [P in K]: number };

export type MovieResponse = WithNumberIds<AdminMovie, 'id'>;
export type HallResponse = WithNumberIds<Hall, 'id'>;
export type ShowtimeResponse = WithNumberIds<AdminShowtime, 'id' | 'movieId' | 'hallId'>;
export type OrderResponse = WithNumberIds<AdminOrder, 'showtimeId'>;
export type TicketCheckResponse = Omit<TicketCheck, 'showtimeId'> & { showtimeId: number | null };

export const toMovie = (movie: MovieResponse): AdminMovie => ({ ...movie, id: String(movie.id) });

export const toHall = (hall: HallResponse): Hall => ({ ...hall, id: String(hall.id) });

export const toShowtime = (showtime: ShowtimeResponse): AdminShowtime => ({
    ...showtime,
    id: String(showtime.id),
    movieId: String(showtime.movieId),
    hallId: String(showtime.hallId),
});

export const toOrder = (order: OrderResponse): AdminOrder => ({ ...order, showtimeId: String(order.showtimeId) });

export const toTicketCheck = (check: TicketCheckResponse): TicketCheck => ({
    ...check,
    showtimeId: check.showtimeId === null ? null : String(check.showtimeId),
});
