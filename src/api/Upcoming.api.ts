import { get } from '@/api/http';
import type { Movie, UpcomingMovie } from '@/types/movie.types';
import { formatDuration } from '@/utils/format';

type UpcomingResponse = Movie & { opensAt: string | null; releaseDate: string | null };

const RE_RELEASE_DAYS = 180;
const DAY_MS = 24 * 60 * 60 * 1000;

function isReRelease(movie: UpcomingResponse) {
    if (!movie.opensAt || !movie.releaseDate) return false;
    return new Date(movie.opensAt).getTime() - new Date(movie.releaseDate).getTime() > RE_RELEASE_DAYS * DAY_MS;
}

export async function getUpcoming(): Promise<UpcomingMovie[]> {
    const movies = await get<UpcomingResponse[]>('/movies/upcoming');

    return movies.map((movie) => {
        const reRelease = isReRelease(movie);
        const genres = movie.genres.slice(0, reRelease ? 1 : 2);

        return {
            id: movie.id,
            title: movie.title,
            meta: [...(reRelease ? ['Re-release'] : []), ...genres, formatDuration(movie.durationMin)].join(' · '),
            kicker: reRelease ? 'BACK IN CINEMAS' : 'RELEASE',
            releaseDate: movie.opensAt ?? movie.releaseDate,
            tint: movie.tint,
            posterPath: movie.posterPath,
        };
    });
}
