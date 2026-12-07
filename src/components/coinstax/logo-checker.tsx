import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ImagePlus, LoaderCircle, LogOut, ShieldCheck, ScanSearch, X } from 'lucide-react';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { lovable } from '@/integrations/lovable';
import { supabase } from '@/integrations/supabase/client';
import { useAppAuth } from './auth-provider';
import { diagnoseLogo, getLogoCheckerAccess } from '@/lib/logo-diagnostics.functions';
import { diagnosisInputSchema, screenshotSchema, type LogoDiagnosis } from '@/lib/logo-diagnostics';

export function LogoChecker() {
  const { userId, ready } = useAppAuth();
  const getAccess = useServerFn(getLogoCheckerAccess);
  const analyze = useServerFn(diagnoseLogo);
  const access = useQuery({ queryKey: ['logo-checker-access', userId], queryFn: () => getAccess(), enabled: Boolean(userId), retry: false });
  const [screenshot, setScreenshot] = useState('');
  const [filename, setFilename] = useState('');
  const [device, setDevice] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<LogoDiagnosis | null>(null);
  async function signIn(provider: 'google' | 'lovable') {
    setError('');
    try {
      const response = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/settings` });
      if (response.error) setError('Sign-in did not complete. Please try again.');
    } catch { setError('Sign-in is unavailable. Please try again.'); }
  }
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setError('');
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) { setError('Choose a PNG, JPEG, or WebP screenshot smaller than 5 MB.'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const value = typeof reader.result === 'string' ? reader.result : '';
      const parsed = screenshotSchema.safeParse(value);
      if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Invalid screenshot.'); return; }
      setScreenshot(value); setFilename(file.name); setResult(null);
    };
    reader.onerror = () => setError('The screenshot could not be opened.');
    reader.readAsDataURL(file);
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = diagnosisInputSchema.safeParse({ screenshot, device, symptoms });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Check your inputs.'); return; }
    setBusy(true); setError(''); setResult(null);
    try {
      const response = await analyze({ data: parsed.data });
      setResult(response.diagnosis); setError(response.error ?? '');
    } catch { setError('Analysis is unavailable. Check your administrator access before trying again.'); }
    finally { setBusy(false); }
  }
  return <>
    <header className="page-header"><h1>Settings</h1></header>
    <section className="p-6 space-y-6 max-w-3xl">
      <div className="flex items-center justify-between gap-4"><h2 className="flex items-center gap-2 text-lg font-semibold"><ShieldCheck className="size-5 text-primary"/>Logo diagnostics</h2>{userId && <Button variant="ghost" size="icon" title="Sign out" aria-label="Sign out" disabled={busy} onClick={() => { setScreenshot(''); setResult(null); void supabase.auth.signOut(); }}><LogOut/></Button>}</div>
      {!ready ? <p role="status" className="text-muted-foreground">Checking sign-in…</p> : !userId ? <div className="space-y-4"><p className="text-sm text-muted-foreground">Administrator sign-in required.</p><div className="flex flex-wrap gap-3"><Button variant="outline" onClick={() => void signIn('google')}><svg aria-hidden="true" className="size-[18px]" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button><Button variant="outline" onClick={() => void signIn('lovable')}><LovableMark/>Continue with Lovable</Button></div></div>
      : access.isPending ? <p role="status">Checking administrator access…</p> : access.isError ? <div><p className="text-sm text-destructive">Administrator access could not be checked.</p><Button variant="outline" onClick={() => void access.refetch()}>Check again</Button></div> : !access.data?.isAdmin ? <p className="text-sm text-muted-foreground">Administrator access has not been assigned to this account.</p> : <>
        <form onSubmit={submit} className="space-y-5">
          <div className="space-y-2"><Label htmlFor="logo-screenshot">Screenshot</Label><Input id="logo-screenshot" type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={upload}/>{screenshot ? <div className="space-y-2"><img src={screenshot} alt="Uploaded logo issue screenshot" className="max-h-64 max-w-full object-contain rounded-md border border-border"/><div className="flex items-center gap-2"><span className="text-sm text-muted-foreground break-all">{filename}</span><Button type="button" variant="ghost" size="icon" title="Remove screenshot" aria-label="Remove screenshot" disabled={busy} onClick={() => { setScreenshot(''); setFilename(''); setResult(null); }}><X/></Button></div></div> : <ImagePlus className="size-6 text-muted-foreground"/>}</div>
          <div className="space-y-2"><Label htmlFor="logo-device">Device and browser</Label><Textarea id="logo-device" placeholder="e.g. iPhone 15, iOS 18, Safari; menu open" value={device} maxLength={1000} disabled={busy} onChange={event => setDevice(event.target.value)}/></div>
          <div className="space-y-2"><Label htmlFor="logo-symptoms">What happened to the logo?</Label><Textarea id="logo-symptoms" placeholder="e.g. Missing after publishing, but visible in preview" value={symptoms} maxLength={3000} disabled={busy} onChange={event => setSymptoms(event.target.value)}/></div>
          <p className="text-xs text-muted-foreground">Your screenshot and descriptions are sent to AI for analysis. Remove private information first. AI usage may incur charges.</p>
          <Button type="submit" disabled={busy || !screenshot || !device.trim() || !symptoms.trim()}>{busy ? <LoaderCircle className="animate-spin motion-reduce:animate-none"/> : <ScanSearch/>}{busy ? 'Analyzing screenshot…' : 'Analyze logo'}</Button>
        </form>
        {busy && <p role="status" className="text-sm text-muted-foreground">Examining the screenshot and device details…</p>}
        {result && <section aria-label="Logo analysis results" className="space-y-4 border-t border-border pt-5"><h3 className="text-lg font-semibold">Analysis</h3><p className="text-sm">{result.summary}</p><ol className="space-y-4">{result.findings.map((finding, index) => <li key={index} className="border-l-2 border-primary pl-4 space-y-2"><h4 className="font-medium">{index + 1}. {finding.cause}</h4><p className="text-xs text-muted-foreground">{finding.confidence} confidence</p><p className="text-sm">{finding.evidence}</p><p className="text-sm text-muted-foreground"><strong>Check: </strong>{finding.check}</p></li>)}</ol><p className="text-xs text-muted-foreground">{result.limitations}</p></section>}
      </>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </section>
  </>;
}