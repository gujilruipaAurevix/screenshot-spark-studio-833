import { createFileRoute } from '@tanstack/react-router';
import { Images } from 'lucide-react';
import { PlaceholderPage } from '@/components/coinstax/placeholder-page';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/nft-update')({
  head: () => pageMetadata('NFT Update', 'NFT updates on Aurevix.'),
  component: Page,
});
function Page() { return <PlaceholderPage title="NFT Update" icon={Images} message="No NFT updates yet."/>; }