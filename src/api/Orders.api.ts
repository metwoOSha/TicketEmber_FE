import { ApiError, get, post } from '@/api/http';
import type { Order, OrderStatus, PayResult, Ticket } from '@/types/booking.types';

type OrderResponse = {
    id: string;
    code: string;
    status: OrderStatus;
    screeningId: number;
    startsAt: string;
    endsAt?: string;
    hall: string;
    movie: { id: number; title: string; tint: string[] };
    seats: string[];
    totalCents: number;
    expiresAt: string;
    email: string;
    tickets: Ticket[];
};

function toOrder(order: OrderResponse): Order {
    return {
        id: order.id,
        code: order.code,
        status: order.status,
        sessionId: String(order.screeningId),
        movieId: String(order.movie.id),
        movieTitle: order.movie.title,
        startsAt: order.startsAt,
        endsAt: order.endsAt ?? order.startsAt,
        hall: order.hall,
        seats: order.seats,
        totalCents: order.totalCents,
        expiresAt: order.expiresAt,
        usedAt: order.tickets.find((ticket) => ticket.usedAt)?.usedAt ?? null,
        email: order.email,
        tintColor: order.movie.tint[0] ?? '#444444',
        tickets: order.tickets,
    };
}

export async function createOrder(input: { sessionId: string; seatIds: number[] }): Promise<Order> {
    return toOrder(await post<OrderResponse>('/orders', { screeningId: Number(input.sessionId), screeningSeatIds: input.seatIds }));
}

export async function getOrder(id: string): Promise<Order | null> {
    try {
        return toOrder(await get<OrderResponse>(`/orders/${id}`));
    } catch (error) {
        if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
        throw error;
    }
}

export async function getOrders(): Promise<Order[]> {
    return (await get<OrderResponse[]>('/orders')).map(toOrder);
}

export async function getUnpaidOrder(): Promise<Order | null> {
    const { order } = await get<{ order: OrderResponse | null }>('/orders/unpaid');
    return order ? toOrder(order) : null;
}

export async function payOrder(input: { id: string }): Promise<PayResult> {
    return post<PayResult>(`/orders/${input.id}/pay`);
}

export async function cancelOrder(id: string): Promise<Order> {
    return toOrder(await post<OrderResponse>(`/orders/${id}/cancel`));
}
