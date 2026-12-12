'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from '@/components/Logo/Logo';
import SearchModal from '@/components/SearchModal/SearchModal';
import TicketStub from '@/components/TicketStub/TicketStub';
import { useLogout } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/auth.store';
import cls from './MobileNav.module.css';

type Props = { nav: { href: string; label: string }[] };

const SearchIcon = () => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
    >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
    </svg>
);

export default function MobileNav({ nav }: Props) {
    const pathname = usePathname();
    const user = useAuthStore((s) => s.user);
    const logout = useLogout();
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const close = () => setOpen(false);
    const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

    return (
        <div className={cls.mobile}>
            <button type="button" className={cls.icon} aria-label="Search" onClick={() => setSearch(true)}>
                <SearchIcon />
            </button>
            <button type="button" className={cls.icon} aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <path d="M4 8h16M4 16h16" />
                </svg>
            </button>

            {open && (
                <div className={cls.menu} role="dialog" aria-modal="true" aria-label="Menu">
                    <div className={cls.top}>
                        <Logo className={cls.brand} />
                        <button type="button" className={cls.icon} aria-label="Close menu" onClick={close}>
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>

                    <button
                        type="button"
                        className={cls.search}
                        onClick={() => {
                            close();
                            setSearch(true);
                        }}
                    >
                        <SearchIcon />
                        Search films
                    </button>

                    <nav className={cls.nav}>
                        {nav.map((item, i) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={clsx(cls.link, isActive(item.href) && cls.active)}
                                style={{ animationDelay: `${0.05 + i * 0.07}s` }}
                                onClick={close}
                            >
                                {item.label}
                                <span className={cls.arrow}>→</span>
                            </Link>
                        ))}
                    </nav>

                    <div className={cls.account}>
                        {user ? (
                            <>
                                <div className={cls.who}>
                                    <span className={cls.avatar}>{user.name.charAt(0).toUpperCase()}</span>
                                    <span className={cls.names}>
                                        <span className={cls.name}>{user.name}</span>
                                        <span className={cls.email}>{user.email}</span>
                                    </span>
                                </div>
                                <Link href="/settings" className={cls.item} onClick={close}>
                                    Settings
                                </Link>
                                {user.role === 'ADMIN' && (
                                    <Link href="/admin" className={cls.item} onClick={close}>
                                        Admin
                                    </Link>
                                )}
                                <button
                                    type="button"
                                    className={cls.item}
                                    disabled={logout.isPending}
                                    onClick={() => {
                                        close();
                                        logout.mutate();
                                    }}
                                >
                                    Log out
                                </button>
                            </>
                        ) : (
                            <>
                                <div onClick={close}>
                                    <TicketStub href="/login" label="LOG IN" extra="→" ariaLabel="Log in" />
                                </div>
                                <p className={cls.hint}>Log in to buy tickets and keep them in one place.</p>
                            </>
                        )}
                    </div>
                </div>
            )}

            {search && <SearchModal onClose={() => setSearch(false)} />}
        </div>
    );
}
