import { createFileRoute } from '@tanstack/react-router';
import { House } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/dashboard')({
 head: () => pageMetadata('Dashboard', 'Dashboard workspace for Coinstax, your crypto market dashboard.'),
 component: Page,
});
function Page() { return <PlaceholderPage title="Dashboard" icon={House} message="Your dashboard is waiting for your first activity."/>; }
