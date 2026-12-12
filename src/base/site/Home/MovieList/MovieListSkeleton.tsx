import Skeleton from '@/components/Skeleton/Skeleton';
import cls from './MovieList.module.css';

export default function MovieListSkeleton() {
    return (
        <div aria-busy aria-label="Loading movies">
            {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className={cls.film} style={{ opacity: 1, animation: 'none' }}>
                    <Skeleton className={cls.poster} width="100%" height="auto" />
                    <div className={cls.head} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <Skeleton width="60%" height={28} />
                        <Skeleton width="40%" height={12} />
                    </div>
                    <div className={cls.rest}>
                        <div className={cls.sessions}>
                            <Skeleton width="100%" height={72} />
                            <Skeleton width="100%" height={72} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
