import type { ReactNode } from 'react';
import AdminGuard from '@/layout/AdminLayout/AdminGuard';
import AdminLayout from '@/layout/AdminLayout/AdminLayout';

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <AdminGuard>
            <AdminLayout>{children}</AdminLayout>
        </AdminGuard>
    );
}
