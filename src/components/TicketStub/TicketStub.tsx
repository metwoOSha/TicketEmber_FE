import clsx from 'clsx';
import Link from 'next/link';
import type { ReactNode } from 'react';
import cls from './TicketStub.module.css';

type LabelButton = { onClick: () => void; expanded: boolean; ariaLabel: string };

type Props = {
    href: string;
    label: ReactNode;
    extra: ReactNode;
    ariaLabel: string;
    title?: string;
    labelButton?: LabelButton;
};

/** Ticket-shaped link with a perforation: "LOG IN | →", "DIMA | 02". */
export default function TicketStub({ href, label, extra, ariaLabel, title, labelButton }: Props) {
    if (!labelButton) {
        return (
            <Link href={href} className={cls.stub} aria-label={ariaLabel} title={title}>
                <span className={cls.a}>{label}</span>
                <span className={cls.perf} />
                <span className={cls.b}>{extra}</span>
            </Link>
        );
    }

    return (
        <div className={clsx(cls.stub, cls.split)}>
            <button
                type="button"
                className={clsx(cls.a, cls.part)}
                aria-label={labelButton.ariaLabel}
                aria-haspopup="menu"
                aria-expanded={labelButton.expanded}
                onClick={labelButton.onClick}
            >
                {label}
            </button>
            <span className={cls.perf} />
            <Link href={href} className={clsx(cls.b, cls.part)} aria-label={ariaLabel} title={title}>
                {extra}
            </Link>
        </div>
    );
}
