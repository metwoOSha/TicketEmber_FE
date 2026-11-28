import type { Metadata } from 'next';
import Checkout from '@/base/site/Checkout/Checkout';

export const metadata: Metadata = { title: 'Checkout' };

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <Checkout id={id} />;
}
