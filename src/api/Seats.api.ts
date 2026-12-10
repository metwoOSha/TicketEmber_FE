import { ApiError, get } from '@/api/http';
import type { HallRow, SeatMap } from '@/types/booking.types';

type SeatType = 'STANDARD' | 'PREMIUM' | 'SOFA';

type SeatResponse = { id: number; row: number; number: number; type: SeatType; status: 'FREE' | 'HELD' | 'SOLD' };

type SeatMapResponse = {
    id: number;
    startsAt: string;
    movie: { id: number; title: string };
    hall: { name: string; rows: number; cols: number; aisles: number[]; sofaAisles: number[] };
    standardPrice: number;
    premiumPrice: number;
    seats: SeatResponse[];
};

const ROW_NAMES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BIG_HALL_SEATS = 150;
const BIG_HALL_ZOOM = 0.8;

function toSeatMap(res: SeatMapResponse): SeatMap {
    const taken: string[] = [];
    const seatIds: Record<string, number> = {};

    const rows: HallRow[] = Array.from({ length: res.hall.rows }, (_, index) => {
        const name = ROW_NAMES[index];
        const own = res.seats.filter((seat) => seat.row === index + 1);
        const sofaRow = own.some((seat) => seat.type === 'SOFA');
        const count = sofaRow ? Math.max(...own.map((seat) => seat.number)) : res.hall.cols;

        const seats = Array.from({ length: count }, (_, i) => {
            const num = i + 1;
            const id = `${name}${num}`;
            const seat = own.find((s) => s.number === num);

            if (!seat || seat.status !== 'FREE') taken.push(id);
            if (seat) seatIds[id] = seat.id;

            return {
                id,
                row: name,
                num,
                kind: seat && seat.type !== 'STANDARD' ? ('premium' as const) : ('standard' as const),
                wide: seat?.type === 'SOFA',
            };
        });

        return { name, aisles: sofaRow ? res.hall.sofaAisles : res.hall.aisles, seats };
    });

    const types = new Set(res.seats.map((seat) => seat.type));
    const total = rows.reduce((sum, row) => sum + row.seats.length, 0);
    const big = total > BIG_HALL_SEATS;

    return {
        sessionId: String(res.id),
        movieId: String(res.movie.id),
        movieTitle: res.movie.title,
        startsAt: res.startsAt,
        hall: res.hall.name,
        layout: {
            rows,
            premiumLabel: types.has('SOFA') && !types.has('PREMIUM') ? 'Sofa' : 'Premium',
            big,
            fitZoom: big ? BIG_HALL_ZOOM : 1,
        },
        taken,
        seatIds,
        standardCents: res.standardPrice,
        premiumCents: res.premiumPrice,
    };
}

export async function getSeatMap(sessionId: string): Promise<SeatMap | null> {
    try {
        return toSeatMap(await get<SeatMapResponse>(`/screenings/${sessionId}/seats`));
    } catch (error) {
        if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
        throw error;
    }
}
