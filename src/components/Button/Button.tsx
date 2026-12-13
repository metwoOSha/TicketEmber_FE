import clsx from 'clsx';
import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import cls from './Button.module.css';

type Props = {
    variant?: 'primary' | 'ghost' | 'danger' | 'dangerSolid';
    size?: 'lg' | 'md' | 'sm';
    /** Adds the animated "→" */
    arrow?: boolean;
    /** Renders a link instead of a <button> */
    href?: string;
    loading?: boolean;
    className?: string;
    children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export default function Button({
    variant = 'primary',
    size = 'lg',
    arrow,
    href,
    loading,
    className,
    children,
    disabled,
    type = 'button',
    ...rest
}: Props) {
    const classes = clsx(cls.btn, cls[variant], size !== 'lg' && cls[size], loading && cls.loading, !arrow && cls.solo, className);
    const content = (
        <>
            <span className={cls.label}>{children}</span>
            {arrow && <span className={cls.arrow}>→</span>}
            {loading && <span className={cls.spinner} aria-hidden="true" />}
        </>
    );

    if (href) {
        return (
            <Link href={href} className={classes}>
                {content}
            </Link>
        );
    }

    return (
        <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
            {content}
        </button>
    );
}
