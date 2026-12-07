import { z } from 'zod';

export function requireAdministrator(isAdmin: boolean) {
  if (!isAdmin) throw new Error('Administrator access required.');
}

export const screenshotSchema = z.string().max(7_000_000).regex(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/, 'Choose a PNG, JPEG, or WebP screenshot.').superRefine((value, ctx) => {
  try {
    const [header, encoded] = value.split(',');
    if (!encoded) throw new Error('Missing image');
    const bytes = atob(encoded);
    const png = bytes.startsWith('\x89PNG\r\n\x1a\n');
    const jpeg = bytes.startsWith('\xff\xd8\xff');
    const webp = bytes.startsWith('RIFF') && bytes.slice(8, 12) === 'WEBP';
    if (bytes.length > 5 * 1024 * 1024 || !(header?.includes('/png') && png || header?.includes('/jpeg') && jpeg || header?.includes('/webp') && webp)) throw new Error('Invalid image');
  } catch {
    ctx.addIssue({ code: 'custom', message: 'Upload a valid screenshot smaller than 5 MB.' });
  }
});

export const diagnosisInputSchema = z.object({
  screenshot: screenshotSchema,
  device: z.string().trim().min(3, 'Describe the device and browser.').max(1000),
  symptoms: z.string().trim().min(3, 'Describe what happened to the logo.').max(3000),
});

export const diagnosisSchema = z.object({
  summary: z.string(),
  findings: z.array(z.object({ cause: z.string(), confidence: z.enum(['Low', 'Medium', 'High']), evidence: z.string(), check: z.string() })),
  limitations: z.string(),
});
export type LogoDiagnosis = z.infer<typeof diagnosisSchema>;