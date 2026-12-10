export const MAX_SEATS = 6;
export const HOLD_MINUTES = 15;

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
