import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageMetadata } from '@/lib/page-metadata';
export const Route = createFileRoute("/")({
  head: () => pageMetadata('Aurevix', 'Aurevix cryptocurrency markets, prices and daily trading activity.'),
  beforeLoad: () => { throw redirect({ to: '/markets' }); },
});
