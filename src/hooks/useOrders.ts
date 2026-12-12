'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { cancelOrder, createOrder, getOrder, getOrders, getUnpaidOrder, payOrder } from '@/api/Orders.api';

const PAYMENT_POLL_MS = 2000;

export function useOrder(id: string, { waitForPayment = false } = {}) {
    return useQuery({
        queryKey: ['order', id],
        queryFn: () => getOrder(id),
        refetchInterval: (query) => (waitForPayment && query.state.data?.status === 'pending' ? PAYMENT_POLL_MS : false),
    });
}

export function useOrders(enabled = true) {
    return useQuery({ queryKey: ['orders'], queryFn: getOrders, enabled });
}

export function useUnpaidOrder(enabled = true) {
    return useQuery({ queryKey: ['unpaid-order'], queryFn: getUnpaidOrder, enabled });
}

export function useCreateOrder() {
    const router = useRouter();
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createOrder,
        onSuccess: (order) => {
            void queryClient.invalidateQueries({ queryKey: ['unpaid-order'] });
            void queryClient.invalidateQueries({ queryKey: ['orders'] });
            router.push(`/checkout/${order.id}`);
        },
    });
}

export function usePayOrder() {
    const router = useRouter();
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: payOrder,
        onSuccess: (result, { id }) => {
            if (result.checkoutUrl) {
                window.location.assign(result.checkoutUrl);
                return;
            }
            void queryClient.invalidateQueries({ queryKey: ['order', id] });
            void queryClient.invalidateQueries({ queryKey: ['unpaid-order'] });
            void queryClient.invalidateQueries({ queryKey: ['orders'] });
            router.push(`/result/${id}`);
        },
    });
}

export function useCancelOrder() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: cancelOrder,
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['unpaid-order'] });
            void queryClient.invalidateQueries({ queryKey: ['orders'] });
            void queryClient.invalidateQueries({ queryKey: ['order'] });
            void queryClient.invalidateQueries({ queryKey: ['seat-map'] });
        },
    });
}
