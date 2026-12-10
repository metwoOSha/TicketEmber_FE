import { get } from '@/api/http';
import { toOrder, toShowtime, type OrderResponse, type ShowtimeResponse } from '@/api/admin/ids';
import type { DashboardData, Period } from '@/types/admin.types';

type DashboardResponse = Omit<DashboardData, 'showtimes' | 'recentOrders'> & {
    showtimes: ShowtimeResponse[];
    recentOrders: OrderResponse[];
};

export async function getDashboard(period: Period): Promise<DashboardData> {
    const data = await get<DashboardResponse>(`/admin/dashboard?period=${period}`);
    return { ...data, showtimes: data.showtimes.map(toShowtime), recentOrders: data.recentOrders.map(toOrder) };
}
