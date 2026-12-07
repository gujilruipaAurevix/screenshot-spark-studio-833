import { describe, expect, it } from 'vitest';
import { requireAdministrator, diagnosisInputSchema } from '@/lib/logo-diagnostics';

describe('Administrator logo diagnostics', () => {
  it('denies non-administrators', () => {
    expect(() => requireAdministrator(false)).toThrow('Administrator access required.');
  });
  it('allows administrators', () => {
    expect(() => requireAdministrator(true)).not.toThrow();
  });
  it('rejects an arbitrary URL instead of a screenshot upload', () => {
    expect(diagnosisInputSchema.safeParse({ screenshot: 'https://example.com/image.png', device: 'iPhone Safari', symptoms: 'Logo missing' }).success).toBe(false);
  });
  it('rejects non-image data masquerading as a screenshot', () => {
    expect(diagnosisInputSchema.safeParse({ screenshot: 'data:image/png;base64,aGVsbG8=', device: 'iPhone Safari', symptoms: 'Logo missing' }).success).toBe(false);
  });
});