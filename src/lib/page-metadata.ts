export function pageMetadata(page: string, description: string) {
 return { meta: [{ title: `${page} · Coinstax` }, { name: 'description', content: description }, { property: 'og:title', content: `${page} · Coinstax` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
