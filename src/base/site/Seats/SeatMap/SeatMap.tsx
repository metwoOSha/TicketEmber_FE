import clsx from 'clsx';
import type { HallLayout } from '@/types/booking.types';
import { formatMoney } from '@/utils/format';
import cls from './SeatMap.module.css';

type Props = {
    layout: HallLayout;
    taken: Set<string>;
    owned: Set<string>;
    selected: string[];
    /** Seat that was lost to someone else: flashes red */
    flashing: string | null;
    zoom: number;
    standardCents: number;
    premiumCents: number;
    onToggle: (id: string) => void;
};

export default function SeatMap({ layout, taken, owned, selected, flashing, zoom, standardCents, premiumCents, onToggle }: Props) {
    const cols = Math.max(...layout.rows.map((r) => r.seats.length));
    // Screen arc is as wide as the widest row
    const screenWidth = Math.round(cols * 38 * 0.9 * zoom);

    return (
        <div className={cls.wrap}>
            <div
                className={cls.screen}
                style={
                    {
                        width: screenWidth,
                        '--screen-width': `${screenWidth}px`,
                        '--hall-height': `${Math.round((layout.rows.length * 36 - 8) * zoom + 60)}px`,
                    } as React.CSSProperties
                }
            />
            <span className={cls.screenLabel}>SCREEN</span>

            <div className={cls.grid} style={{ transform: `scale(${zoom})`, marginBottom: `${(zoom - 1) * layout.rows.length * 38}px` }}>
                {layout.rows.map((row, rowIndex) => {
                    return (
                        <div key={row.name} className={cls.row} style={{ animationDelay: `${0.35 + rowIndex * 0.04}s` }}>
                            <span className={cls.rowName}>{row.name}</span>
                            <div className={cls.seats}>
                                {row.seats.map((seat) => {
                                    const isTaken = taken.has(seat.id);
                                    const isOwned = owned.has(seat.id);
                                    const isSelected = selected.includes(seat.id);
                                    const price = formatMoney(seat.kind === 'premium' ? premiumCents : standardCents);
                                    return (
                                        <span key={seat.id} className={cls.cell}>
                                            {row.aisles.includes(seat.num - 1) && <span className={cls.aisle} />}
                                            <button
                                                type="button"
                                                disabled={isTaken}
                                                aria-pressed={isSelected}
                                                aria-label={`Row ${seat.row}, seat ${seat.num}, ${isOwned ? 'your ticket' : isTaken ? 'taken' : `${seat.kind}, ${price}`}`}
                                                className={clsx(
                                                    cls.seat,
                                                    seat.kind === 'premium' && cls.premium,
                                                    seat.wide && cls.wide,
                                                    isTaken && cls.taken,
                                                    isOwned && cls.owned,
                                                    isSelected && cls.selected,
                                                    flashing === seat.id && cls.flash
                                                )}
                                                onClick={() => onToggle(seat.id)}
                                            >
                                                {isTaken && !isOwned ? '' : seat.num}
                                            </button>
                                        </span>
                                    );
                                })}
                            </div>
                            <span className={cls.rowName}>{row.name}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
