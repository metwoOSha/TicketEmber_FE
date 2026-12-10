'use client';

import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { getMe } from '@/api/Auth.api';
import { useAuthStore } from '@/store/auth.store';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const setUser = useAuthStore((s) => s.setUser);
    const { data } = useQuery({ queryKey: ['me'], queryFn: getMe, staleTime: Infinity, retry: false });

    useEffect(() => {
        if (data !== undefined) setUser(data);
    }, [data, setUser]);

    return children;
}
