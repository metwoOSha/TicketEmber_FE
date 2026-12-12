'use client';

import { notFound } from 'next/navigation';
import { useState } from 'react';
import { useMovie } from '@/hooks/useMovies';
import { hexToRgbString } from '@/utils/format';
import Cast from './Cast/Cast';
import Details from './Details/Details';
import MovieHero from './MovieHero/MovieHero';
import MovieSkeleton from './MovieSkeleton';
import MoreMovies from './MoreMovies/MoreMovies';
import Sessions from './Sessions/Sessions';
import Stills from './Stills/Stills';
import TrailerModal from './TrailerModal';
import cls from './Movie.module.css';

export default function Movie({ id }: { id: string }) {
    const { data: movie, isPending } = useMovie(id);
    const [trailerOpen, setTrailerOpen] = useState(false);

    if (isPending) return <MovieSkeleton />;
    // The site's 404 page, with a way back, instead of a dead-end line
    if (!movie) notFound();

    // The page glow is tinted from the poster color
    const glow = hexToRgbString(movie.tint[0]);

    return (
        <div className={cls.page} style={{ '--glow': glow } as React.CSSProperties}>
            {/* React hoists <title> into <head>; the movie is only known here, after loading */}
            <title>{`${movie.title} · Ticketember`}</title>
            <div className={cls.glow} />
            <MovieHero movie={movie} onTrailer={() => setTrailerOpen(true)} />
            {movie.status !== 'soon' && <Sessions movieId={movie.id} />}
            {movie.cast.length > 0 && <Cast cast={movie.cast} tint={movie.tint[0]} />}
            <Stills paths={movie.stills} />
            {movie.info.length > 0 && <Details info={movie.info} />}
            <MoreMovies excludeId={movie.id} />
            {trailerOpen && <TrailerModal movie={movie} onClose={() => setTrailerOpen(false)} />}
        </div>
    );
}
