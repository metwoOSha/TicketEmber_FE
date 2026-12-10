'use client';

import Link from 'next/link';
import Button from '@/components/Button/Button';
import PageContainer from '@/components/PageContainer/PageContainer';
import { useLogout } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import { useAuthStore } from '@/store/auth.store';
import cls from './Settings.module.css';

export default function Settings() {
    const user = useAuthStore((s) => s.user);
    const { data: orders } = useOrders();
    const logout = useLogout();

    const fields = [
        { label: 'NAME', value: user?.name ?? '' },
        { label: 'EMAIL', value: user?.email ?? '' },
    ];

    return (
        <PageContainer>
            <div className={cls.layout}>
                <nav className={cls.menu}>
                    <span className={cls.active}>Profile</span>
                    <Link href="/my-tickets" className={cls.item}>
                        My tickets
                    </Link>
                </nav>

                <div className={cls.content}>
                    <h1 className={cls.title}>Profile</h1>
                    <p className={cls.meta}>{orders?.length ?? 0} orders</p>

                    <div className={cls.list}>
                        {fields.map((f) => (
                            <div key={f.label} className={cls.field}>
                                <div className={cls.fieldText}>
                                    <span className={cls.label}>{f.label}</span>
                                    <span className={cls.value}>{f.value}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={cls.footer}>
                        <Button variant="ghost" loading={logout.isPending} onClick={() => logout.mutate()}>
                            Log out
                        </Button>
                        <span className={cls.note}>You&apos;ll stay logged in on other devices.</span>
                    </div>
                </div>
            </div>
        </PageContainer>
    );
}
