import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type SeatSelection = {
    sessionId: string;
    movieTitle: string;
    /** ISO string */
    startsAt: string;
    seats: string[];
};

type BookingState = {
    selection: SeatSelection | null;
    setSelection: (selection: SeatSelection | null) => void;
};

/** Seats picked before the user logged in, so login can say what is waiting. Kept in sessionStorage, so a reload keeps them. */
export const useBookingStore = create<BookingState>()(
    persist(
        (set) => ({
            selection: null,
            setSelection: (selection) => set({ selection }),
        }),
        { name: 'ticketember-booking', storage: createJSONStorage(() => sessionStorage) }
    )
);
