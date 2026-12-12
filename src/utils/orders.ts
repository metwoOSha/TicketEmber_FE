import dayjs from 'dayjs';
import type { Order } from '@/types/booking.types';

/** Paid until the session ends, or awaiting payment while the hold lasts and the session has not started. */
export function isUpcoming(order: Order) {
    const now = dayjs();
    if (order.status === 'paid') return dayjs(order.endsAt).isAfter(now);
    if (order.status === 'pending') return dayjs(order.expiresAt).isAfter(now) && dayjs(order.startsAt).isAfter(now);
    return false;
}
