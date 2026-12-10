import type { Metadata } from 'next';
import ResultContainer from '@/base/site/Result/ResultContainer';

export const metadata: Metadata = { title: 'Payment result' };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ paid?: string }> };

export default async function ResultPage({ params, searchParams }: Props) {
    const [{ id }, { paid }] = await Promise.all([params, searchParams]);
    return <ResultContainer id={id} justPaid={paid === '1'} />;
}
