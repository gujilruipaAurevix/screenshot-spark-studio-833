import { createFileRoute } from '@tanstack/react-router';
import { Megaphone } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/infofi-camping')({
  head: () => pageMetadata('InfoFi Camping', 'InfoFi Camping updates on Aurevix.'),
  component: Page,
});
function Page() { return <PlaceholderPage title="InfoFi Camping" icon={Megaphone} message="No InfoFi updates yet."/>; }