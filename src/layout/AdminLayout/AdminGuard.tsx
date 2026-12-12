'use client';

import { useQuery } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { getMe } from '@/api/Auth.api';

export default function AdminGuard({ children }: { children: ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { data: me, isPending } = useQuery({ queryKey: ['me'], queryFn: getMe, staleTime: Infinity, retry: false });
    const isAdmin = me?.role === 'ADMIN';

    useEffect(() => {
        if (isPending || isAdmin) return;
        if (me === null) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
        else router.replace('/');
    }, [isPending, isAdmin, me, pathname, router]);

    if (!isAdmin) return null;
    return children;
}
