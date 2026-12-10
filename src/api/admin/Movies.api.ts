import { ApiError, get, post, put } from '@/api/http';
import { toMovie, type MovieResponse } from '@/api/admin/ids';
import type { MovieInput, TmdbResult } from '@/types/admin.types';

function toBody({ genres, ...input }: MovieInput) {
    return {
        ...input,
        genres: genres
            .split(',')
            .map((genre) => genre.trim())
            .filter(Boolean),
    };
}

export async function getMovies() {
    return (await get<MovieResponse[]>('/admin/movies')).map(toMovie);
}

export async function getMovie(movieId: string) {
    try {
        return toMovie(await get<MovieResponse>(`/admin/movies/${movieId}`));
    } catch (error) {
        if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
        throw error;
    }
}

export async function saveMovie({ movieId, input }: { movieId: string | null; input: MovieInput }) {
    const saved = movieId
        ? await put<MovieResponse>(`/admin/movies/${movieId}`, toBody(input))
        : await post<MovieResponse>('/admin/movies', toBody(input));
    return toMovie(saved);
}

export async function archiveMovie(movieId: string) {
    return toMovie(await post<MovieResponse>(`/admin/movies/${movieId}/archive`));
}

export async function searchTmdb(query: string) {
    return get<TmdbResult[]>(`/admin/tmdb/search?q=${encodeURIComponent(query)}`);
}

export async function importMovie(tmdbId: number) {
    return toMovie(await post<MovieResponse>('/admin/movies/import', { tmdbId }));
}
