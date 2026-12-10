'use client';

import dayjs from 'dayjs';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import TicketStub from '@/components/TicketStub/TicketStub';
import { useLogout } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import { useAuthStore } from '@/store/auth.store';
import cls from './HeaderAccount.module.css';

/** Right side of the header: "LOG IN →" for guests, "NAME | 02" (active tickets) when logged in. */
export default function HeaderAccount() {
    const user = useAuthStore((s) => s.user);
    const { data: orders } = useOrders();
    const logout = useLogout();
    const [open, setOpen] = useState(false);
    const box = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onPointer = (event: PointerEvent) => {
            if (!box.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    if (!user) return <TicketStub href="/login" label="LOG IN" extra="→" ariaLabel="Log in" />;

    const active = (orders ?? []).filter(
        (o) => (o.status === 'paid' || o.status === 'pending') && dayjs(o.startsAt).isAfter(dayjs())
    ).length;

    return (
        <div ref={box} className={cls.account}>
            <TicketStub
                href="/my-tickets"
                label={user.name.toUpperCase()}
                extra={String(active).padStart(2, '0')}
                ariaLabel={`My tickets, ${active} active`}
                title={`${active} active tickets`}
                labelButton={{ onClick: () => setOpen((o) => !o), expanded: open, ariaLabel: 'Account menu' }}
            />
            {open && (
                <div className={cls.menu} role="menu">
                    <div className={cls.who}>
                        <span className={cls.name}>{user.name}</span>
                        <span className={cls.email}>{user.email}</span>
                    </div>
                    <Link href="/my-tickets" role="menuitem" className={cls.item} onClick={() => setOpen(false)}>
                        My tickets
                    </Link>
                    <Link href="/settings" role="menuitem" className={cls.item} onClick={() => setOpen(false)}>
                        Settings
                    </Link>
                    {user.role === 'ADMIN' && (
                        <Link href="/admin" role="menuitem" className={cls.item} onClick={() => setOpen(false)}>
                            Admin
                        </Link>
                    )}
                    <button
                        type="button"
                        role="menuitem"
                        className={cls.item}
                        disabled={logout.isPending}
                        onClick={() => logout.mutate()}
                    >
                        Log out
                    </button>
                </div>
            )}
        </div>
    );
}
