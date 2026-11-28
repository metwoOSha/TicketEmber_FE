import cls from './Grain.module.css';

/** Film-grain overlay over the whole screen. Put it as the first child of the layout. */
export default function Grain() {
    return <div className={cls.grain} aria-hidden />;
}
