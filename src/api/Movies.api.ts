import type { Movie, MovieDetails, MovieWithSessions, Session } from '@/types/movie.types';
import { ApiError, get } from '@/api/http';
import { formatDay } from '@/utils/format';

type MovieResponse = Omit<MovieDetails, 'info'>;

const languages = new Intl.DisplayNames(['en'], { type: 'language' });

function movieInfo(movie: MovieResponse): MovieDetails['info'] {
    const info = [
        { label: 'RELEASE', value: movie.status === 'soon' && movie.opensAt ? formatDay(movie.opensAt) : '' },
        { label: 'ORIGINAL TITLE', value: movie.title },
        { label: 'LANGUAGE', value: languages.of(movie.originalLanguage) ?? movie.originalLanguage },
        { label: 'YEAR', value: movie.year ? String(movie.year) : '' },
        { label: 'AGE RATING', value: movie.ageRating ?? '' },
    ];

    return info.filter((item) => item.value);
}

export async function getMovies(date: string): Promise<MovieWithSessions[]> {
    const movies = await get<MovieWithSessions[]>(`/movies/showing?date=${date}`);
    return movies.map((movie) => ({ ...movie, sessionsDate: movie.sessionsDate ?? (movie.sessions.length ? date : null) }));
}

export async function getMovie(id: string): Promise<MovieDetails | null> {
    try {
        const movie = await get<MovieResponse>(`/movies/${id}`);
        return { ...movie, info: movieInfo(movie) };
    } catch (error) {
        if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
        throw error;
    }
}

export async function getMovieSessions(movieId: string): Promise<Session[]> {
    return get<Session[]>(`/movies/${movieId}/sessions`);
}

export async function getMoreMovies(excludeId: string): Promise<Movie[]> {
    return get<Movie[]>(`/movies/${excludeId}/more`);
}
