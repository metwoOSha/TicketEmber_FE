import type { Metadata } from 'next';
import Settings from '@/base/site/Settings/Settings';

export const metadata: Metadata = { title: 'Settings' };

export default function SettingsPage() {
    return <Settings />;
}
