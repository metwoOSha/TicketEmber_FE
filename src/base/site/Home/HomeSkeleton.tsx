import Skeleton from '@/components/Skeleton/Skeleton';
import cls from './HomeSkeleton.module.css';

const COLUMNS = 5;

export default function HomeSkeleton() {
    return (
        <div className={cls.row} aria-busy aria-label="Loading movies">
            {Array.from({ length: COLUMNS }, (_, i) => (
                <div key={i} className={cls.col} style={{ animationDelay: `${i * 0.12}s` }}>
                    <div className={cls.info}>
                        <Skeleton width="72%" height={26} />
                        <Skeleton width="48%" height={12} />
                    </div>
                </div>
            ))}
        </div>
    );
}
