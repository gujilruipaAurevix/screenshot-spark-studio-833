export function pageMetadata(page: string, description: string) {
 return { meta: [{ title: `${page} · Aurevix` }, { name: 'description', content: description }, { property: 'og:title', content: `${page} · Aurevix` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
