import { createFileRoute } from '@tanstack/react-router';
import { ArrowLeftRight } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/transactions')({
 head: () => pageMetadata('Transactions', 'Transactions workspace for Coinstax, your crypto market dashboard.'),
 component: Page,
});
function Page() { return <PlaceholderPage title="Transactions" icon={ArrowLeftRight} message="No transactions yet."/>; }
