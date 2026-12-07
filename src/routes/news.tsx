import { createFileRoute } from '@tanstack/react-router';
import { Newspaper } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/news')({
 head: () => pageMetadata('News', 'News workspace for Coinstax, your crypto market dashboard.'),
 component: Page,
});
function Page() { return <PlaceholderPage title="News" icon={Newspaper} message="No news articles yet."/>; }
