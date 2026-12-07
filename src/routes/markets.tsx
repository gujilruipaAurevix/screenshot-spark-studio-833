import { createFileRoute } from '@tanstack/react-router';
import { MarketsPage } from '@/components/coinstax/markets-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/markets')({
 head: () => pageMetadata('Markets', 'Explore cryptocurrency prices, daily changes and trading volumes on Coinstax.'),
 component: MarketsPage,
});
