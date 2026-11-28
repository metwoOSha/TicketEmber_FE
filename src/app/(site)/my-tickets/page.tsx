import type { Metadata } from 'next';
import MyTickets from '@/base/site/MyTickets/MyTickets';

export const metadata: Metadata = { title: 'My tickets' };

export default async function MyTicketsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
    const { tab } = await searchParams;
    return <MyTickets initialTab={tab === 'history' ? 'history' : 'upcoming'} />;
}
