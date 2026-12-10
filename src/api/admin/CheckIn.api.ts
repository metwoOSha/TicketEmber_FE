import { get, post } from '@/api/http';
import { toTicketCheck, type TicketCheckResponse } from '@/api/admin/ids';
import type { ScanEntry } from '@/types/admin.types';

type CheckInput = { ticketId: string; showtimeId: string };

const body = ({ ticketId, showtimeId }: CheckInput) => ({ ticketId, showtimeId: Number(showtimeId) });

export async function checkTicket(input: CheckInput) {
    return toTicketCheck(await post<TicketCheckResponse>('/admin/check-in/check', body(input)));
}

export async function admitTicket(input: CheckInput) {
    return toTicketCheck(await post<TicketCheckResponse>('/admin/check-in/admit', body(input)));
}

export async function getScans() {
    return get<ScanEntry[]>('/admin/check-in/scans');
}
