import type { Metadata } from 'next';
import Ticket from '@/base/site/Ticket/Ticket';

export const metadata: Metadata = { title: 'Ticket' };

export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <Ticket id={id} />;
}
