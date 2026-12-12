import type { HallLayout } from '@/types/booking.types';

export const MAX_SEATS = 6;
export const HOLD_MINUTES = 15;

const SEAT = 30;
const WIDE_SEAT = 66;
const SEAT_GAP = 6;
const AISLE = 28;
const ROW_LABELS = 16 * 2 + 10 * 2;
const ROW = 28;
const ROW_GAP = 8;

export const SEAT_MAP_EXTRA = 190;
export const MAX_FIT_ZOOM = 1.4;
export const STUB_BAR = 130;

/** Width of the seat grid at 100%, matching SeatMap's CSS. */
export function hallWidth(layout: HallLayout) {
    return Math.max(
        ...layout.rows.map(
            (row) =>
                ROW_LABELS +
                row.seats.reduce((sum, seat) => sum + (seat.wide ? WIDE_SEAT : SEAT), 0) +
                SEAT_GAP * (row.seats.length - 1) +
                AISLE * row.aisles.length
        )
    );
}

/** "C5, C6" -> "Row C · 5, 6" (several rows are joined with " / "). */
export function formatSeats(ids: string[]) {
    const byRow = new Map<string, number[]>();
    for (const id of ids) {
        const row = id[0];
        byRow.set(row, [...(byRow.get(row) ?? []), Number(id.slice(1))]);
    }
    return [...byRow.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([row, nums]) => `Row ${row} · ${nums.sort((a, b) => a - b).join(', ')}`)
        .join(' / ');
}

/** Height of the seat rows at 100%, without the screen above them. */
export function hallHeight(layout: HallLayout) {
    return layout.rows.length * (ROW + ROW_GAP) - ROW_GAP;
}
