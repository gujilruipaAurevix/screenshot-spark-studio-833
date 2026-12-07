import { createFileRoute } from '@tanstack/react-router';
import { Calculator } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/calculator')({
 head: () => pageMetadata('Calculator', 'Calculator workspace for Coinstax, your crypto market dashboard.'),
 component: Page,
});
function Page() { return <PlaceholderPage title="Calculator" icon={Calculator} message="Your calculator workspace is coming soon."/>; }
