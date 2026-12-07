import type { LucideIcon } from 'lucide-react';
export function PlaceholderPage({title, icon: Icon, message}: {title: string; icon: LucideIcon; message: string}) {
 return <><header className="page-header"><h1>{title}</h1></header><div className="empty-state"><Icon/><h2>{title}</h2><p>{message}</p></div></>;
}
