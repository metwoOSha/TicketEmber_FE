import type { Metadata } from 'next';
import ResultContainer from '@/base/site/Result/ResultContainer';

export const metadata: Metadata = { title: 'Payment result' };

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <ResultContainer id={id} />;
}
