import dayjs from 'dayjs';
import { get } from '@/api/http';
import type { Movie, SearchHit, SearchResults } from '@/types/movie.types';
import { CINEMA_TZ, formatDuration, formatTime } from '@/utils/format';

const MIN_QUERY = 2;

type FoundMovie = Movie & { year: number | null };
type SearchResponse = {
    nowShowing: (FoundMovie & { nextSessions: string[] })[];
    comingSoon: (FoundMovie & { opensAt: string | null })[];
};

const inCinema = (date: string) => dayjs(date).tz(CINEMA_TZ);

function meta(movie: FoundMovie) {
    return [movie.year, movie.genres[0], formatDuration(movie.durationMin)].filter(Boolean).join(' · ');
}

function hit(movie: FoundMovie, note: string): SearchHit {
    return { id: movie.id, title: movie.title, posterPath: movie.posterPath, tint: movie.tint, meta: meta(movie), note };
}

function nextShowtimes(sessions: string[]) {
    if (sessions.length === 0) return 'No showtimes yet';

    const day = inCinema(sessions[0]);
    const sameDay = sessions.filter((startsAt) => inCinema(startsAt).isSame(day, 'day'));
    const label = day.isSame(dayjs().tz(CINEMA_TZ), 'day') ? 'Today' : day.format('ddd D MMM');

    return `${label} · ${sameDay.map(formatTime).join(', ')}`;
}

export async function searchMovies(query: string): Promise<SearchResults> {
    const q = query.trim();
    if (q.length < MIN_QUERY) return { nowShowing: [], comingSoon: [] };

    const data = await get<SearchResponse>(`/movies/search?q=${encodeURIComponent(q)}`);

    return {
        nowShowing: data.nowShowing.map((movie) => hit(movie, nextShowtimes(movie.nextSessions))),
        comingSoon: data.comingSoon.map((movie) =>
            hit(movie, movie.opensAt ? `Opens ${inCinema(movie.opensAt).format('ddd D MMM')}` : 'Coming soon')
        ),
    };
}
