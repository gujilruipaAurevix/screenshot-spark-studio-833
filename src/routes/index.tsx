import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute("/")({
  head: () => pageMetadata('Coinstax', 'Coinstax cryptocurrency markets, prices and daily trading activity.'),
  beforeLoad: () => { throw redirect({ to: '/markets' }); },
});
