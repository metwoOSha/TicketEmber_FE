'use client';

import { useQuery } from '@tanstack/react-query';
import { getUpcoming } from '@/api/Upcoming.api';

export function useUpcoming() {
    return useQuery({ queryKey: ['upcoming'], queryFn: getUpcoming });
}
