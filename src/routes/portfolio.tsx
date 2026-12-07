import { createFileRoute } from '@tanstack/react-router';
import { ChartCandlestick } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/portfolio')({
 head: () => pageMetadata('Portfolio', 'Portfolio workspace for Coinstax, your crypto market dashboard.'),
 component: Page,
});
function Page() { return <PlaceholderPage title="Portfolio" icon={ChartCandlestick} message="No assets in your portfolio yet."/>; }
