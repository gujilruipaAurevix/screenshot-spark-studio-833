import { createFileRoute } from '@tanstack/react-router';
import { Settings } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/settings')({
 head: () => pageMetadata('Settings', 'Settings workspace for Coinstax, your crypto market dashboard.'),
 component: Page,
});
function Page() { return <PlaceholderPage title="Settings" icon={Settings} message="No settings to configure yet."/>; }
