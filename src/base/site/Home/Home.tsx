'use client';

import { useState } from 'react';
import Button from '@/components/Button/Button';
import DayPicker from '@/components/DayPicker/DayPicker';
import { useMovies } from '@/hooks/useMovies';
import { formatDayLabel, getNextDays } from '@/utils/days';
import HomeSkeleton from './HomeSkeleton';
import MovieColumn from './MovieColumn/MovieColumn';
import cls from './Home.module.css';

const DAYS = getNextDays(6);

export default function Home() {
    const [day, setDay] = useState(DAYS[0]);
    const { data: movies, isPending, isError } = useMovies(day);
    const hasMovies = !!movies && movies.length > 0;

    return (
        <div className={cls.home}>
            {isPending ? (
                <HomeSkeleton />
            ) : hasMovies ? (
                <div className={cls.row}>
                    {movies.map((movie, i) => (
                        <MovieColumn key={movie.id} movie={movie} index={i} />
                    ))}
                </div>
            ) : (
                <div className={cls.empty}>
                    {isError && <p className={cls.text}>Could not load movies. Try again in a minute.</p>}
                    {movies?.length === 0 && (
                        <>
                            <h1 className={cls.title}>{day === DAYS[0] ? 'No showtimes today' : `No showtimes on ${formatDayLabel(day)}`}</h1>
                            <p className={cls.text}>Pick another day below or see what opens soon.</p>
                            <Button variant="ghost" size="md" href="/coming-soon">
                                Coming soon
                            </Button>
                        </>
                    )}
                </div>
            )}
            <div className={cls.bar}>
                <DayPicker days={DAYS} value={day} onChange={setDay} />
                {hasMovies && <span className={cls.hint}>HOVER A POSTER TO PICK A SESSION</span>}
            </div>
        </div>
    );
}
