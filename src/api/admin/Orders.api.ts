import { get, post } from '@/api/http';
import { toOrder, type OrderResponse } from '@/api/admin/ids';
import type { OrderFilter, OrderPage } from '@/types/admin.types';

type OrderPageResponse = Omit<OrderPage, 'items'> & { items: OrderResponse[] };

export async function getOrders(filter: OrderFilter): Promise<OrderPage> {
    const params = new URLSearchParams({ status: filter.status, sort: filter.sort, page: String(filter.page) });
    if (filter.query.trim()) params.set('q', filter.query.trim());

    const page = await get<OrderPageResponse>(`/admin/orders?${params}`);
    return { ...page, items: page.items.map(toOrder) };
}

export async function cancelOrder(orderId: string) {
    return toOrder(await post<OrderResponse>(`/admin/orders/${orderId}/cancel`));
}
