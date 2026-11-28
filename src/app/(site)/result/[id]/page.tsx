import type { Metadata } from 'next';
import ResultContainer from '@/base/site/Result/ResultContainer';

export const metadata: Metadata = { title: 'Payment result' };

export default async function ResultPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ status?: string }>;
}) {
    const { id } = await params;
    const { status } = await searchParams;
    return <ResultContainer id={id} status={status} />;
}
