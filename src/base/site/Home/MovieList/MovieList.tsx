import Link from 'next/link';
import type { MovieWithSessions } from '@/types/movie.types';
import { sessionsNote } from '@/utils/days';
import { formatDuration, formatPriceRange, formatTime } from '@/utils/format';
import { tmdbImage } from '@/utils/tmdb';
import cls from './MovieList.module.css';

type Props = { movies: MovieWithSessions[]; day: string };

export default function MovieList({ movies, day }: Props) {
    return (
        <div>
            {movies.map((movie, i) => {
                const poster = tmdbImage(movie.posterPath, 'w342');
                const [tint1, tint2] = movie.tint;
                const note = sessionsNote(day, movie.sessionsDate);
                return (
                    <article key={movie.id} className={cls.film} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                        <Link
                            href={`/movies/${movie.id}`}
                            className={cls.poster}
                            aria-label={movie.title}
                            style={{ background: `linear-gradient(170deg, ${tint1}, ${tint2})` }}
                        >
                            {poster && <img src={poster} alt="" loading="lazy" />}
                        </Link>
                        <div className={cls.head}>
                            <Link href={`/movies/${movie.id}`} className={cls.name}>
                                {movie.title}
                            </Link>
                            <div className={cls.meta}>
                                {[...movie.genres.slice(0, 2), formatDuration(movie.durationMin)].join(' · ')}
                                {!!movie.rating && ` · ★ ${movie.rating.toFixed(1)}`}
                            </div>
                        </div>
                        <div className={cls.rest}>
                            {note && (
                                <div className={cls.when}>
                                    <span className={cls.why}>{note.why}</span>
                                    {note.next && <span className={cls.next}>{note.next}</span>}
                                </div>
                            )}
                            <div className={cls.sessions}>
                                {movie.sessions.map((s) => (
                                    <Link key={s.id} href={`/seats/${s.id}`} className={cls.session}>
                                        <span className={cls.time}>{formatTime(s.startsAt)}</span>
                                        <span className={cls.info}>
                                            <span className={cls.sub}>
                                                {s.format} · {s.language}
                                            </span>
                                            <span className={cls.muted}>
                                                {s.hall} · from {formatPriceRange(s.priceFromCents, s.priceToCents)}
                                            </span>
                                        </span>
                                        <span className={cls.arrow}>→</span>
                                    </Link>
                                ))}
                            </div>
                            <Link href={`/movies/${movie.id}`} className={cls.cta}>
                                ABOUT THE FILM <span>→</span>
                            </Link>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
