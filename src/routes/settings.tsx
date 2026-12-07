import { createFileRoute } from '@tanstack/react-router';
import { LogoChecker } from '@/components/coinstax/logo-checker';
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute('/settings')({
 head: () => pageMetadata('Settings', 'Administrator screenshot-based logo diagnostics for Aurevix.'),
 component: Page,
});
function Page() { return <LogoChecker/>; }
