'use client';

import dayjs from 'dayjs';
import Link from 'next/link';
import { useUpcoming } from '@/hooks/useUpcoming';
import { CINEMA_TZ } from '@/utils/format';
import { tmdbImage } from '@/utils/tmdb';
import cls from './ComingSoon.module.css';

export default function ComingSoon() {
    const { data: films = [] } = useUpcoming();

    return (
        <>
            <h1 className={cls.title}>Coming soon</h1>
            <p className={cls.lead}>Movies opening in our halls soon.</p>
            <div className={cls.grid}>
                {films.map((film, i) => {
                    const poster = tmdbImage(film.posterPath, 'w500');
                    return (
                        <Link
                            key={film.id}
                            href={`/movies/${film.id}`}
                            className={cls.card}
                            style={{ animationDelay: `${0.1 + i * 0.12}s` }}
                        >
                            <div
                                className={cls.poster}
                                style={{
                                    background: `radial-gradient(circle at 50% 30%, rgb(255 255 255 / 0.22), transparent 55%), linear-gradient(170deg, ${film.tint[0]}, ${film.tint[1]})`,
                                }}
                            >
                                {poster && (
                                    <img
                                        className={cls.image}
                                        src={poster}
                                        alt={`${film.title} poster`}
                                        ref={(img) => {
                                            if (img?.complete) img.dataset.loaded = 'true';
                                        }}
                                        onLoad={(e) => {
                                            e.currentTarget.dataset.loaded = 'true';
                                        }}
                                    />
                                )}
                            </div>
                            <h2 className={cls.name}>{film.title}</h2>
                            <p className={cls.meta}>{film.meta}</p>
                            <div className={cls.release}>
                                <span className={cls.when}>
                                    <span className={cls.kicker}>{film.kicker}</span>
                                    <span>
                                        {film.releaseDate
                                            ? dayjs.tz(film.releaseDate, CINEMA_TZ).format('ddd D MMM')
                                            : 'Date to be announced'}
                                    </span>
                                </span>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </>
    );
}
