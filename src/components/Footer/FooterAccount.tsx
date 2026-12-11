'use client';

import Link from 'next/link';
import { useLogout } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/auth.store';
import cls from './Footer.module.css';

export default function FooterAccount() {
    const user = useAuthStore((s) => s.user);
    const logout = useLogout();

    return (
        <div className={cls.col}>
            <span className={cls.heading}>ACCOUNT</span>
            <Link href="/my-tickets" className={cls.link}>
                My tickets
            </Link>
            <Link href="/settings" className={cls.link}>
                Settings
            </Link>
            {user ? (
                <button type="button" className={cls.link} disabled={logout.isPending} onClick={() => logout.mutate()}>
                    Log out
                </button>
            ) : (
                <Link href="/login" className={cls.link}>
                    Log in
                </Link>
            )}
        </div>
    );
}
