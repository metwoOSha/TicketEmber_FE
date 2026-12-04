import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
dayjs.extend(timezone);

// Sessions are shown in cinema time, not the visitor's time.
export const CINEMA_TZ = 'Europe/Kyiv';

// The cinema sells in hryvnias. narrowSymbol gives "₴300" instead of "UAH 300.00".
const uah = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'UAH', currencyDisplay: 'narrowSymbol' });
const uahWhole = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'UAH',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

/** Amount in kopecks -> "₴150" or "₴150.50". */
export function formatMoney(cents: number) {
    return cents % 100 === 0 ? uahWhole.format(cents / 100) : uah.format(cents / 100);
}

const inCinema = (date: Date | string) => dayjs(date).tz(CINEMA_TZ);

/** "18:00" */
export function formatTime(date: Date | string) {
    return inCinema(date).format('HH:mm');
}

/** "Today · 24 Nov", otherwise "Wed 25 Nov". */
export function formatDay(date: Date | string) {
    const d = inCinema(date);
    return d.isSame(dayjs().tz(CINEMA_TZ), 'day') ? `Today · ${d.format('D MMM')}` : d.format('ddd D MMM');
}

/** 136 -> "2h 16m" */
export function formatDuration(minutes: number) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return [h && `${h}h`, m && `${m}m`].filter(Boolean).join(' ');
}

/** (15000, 22000) -> "₴150–₴220", (15000, 15000) -> "₴150" */
export function formatPriceRange(fromCents: number, toCents: number) {
    return fromCents === toCents ? formatMoney(fromCents) : `${formatMoney(fromCents)}–${formatMoney(toCents)}`;
}

/** "31,122,82" for use inside rgba(). Accepts "#rrggbb". */
export function hexToRgbString(hex: string) {
    const n = parseInt(hex.replace('#', ''), 16);
    return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}
