import type { Metadata } from 'next';
import Seats from '@/base/site/Seats/Seats';

export const metadata: Metadata = { title: 'Choose seats' };

export default async function SeatsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <Seats sessionId={decodeURIComponent(id)} />;
}
