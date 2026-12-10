import { get, post, put } from '@/api/http';
import { toHall, type HallResponse } from '@/api/admin/ids';
import type { Hall } from '@/types/admin.types';

export async function getHalls() {
    return (await get<HallResponse[]>('/admin/halls')).map(toHall);
}

export async function saveHall({ id, ...hall }: Hall) {
    const saved = id ? await put<HallResponse>(`/admin/halls/${id}`, hall) : await post<HallResponse>('/admin/halls', hall);
    return toHall(saved);
}
