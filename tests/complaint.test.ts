import { describe, expect, it } from 'vitest';
import { isComplaintSubmitted } from '../src/kt';

describe('isComplaintSubmitted', () => {
  it('treats a popup left open as a failed complaint even after a dialog was accepted', () => {
    expect(isComplaintSubmitted(true)).toBe(false);
  });

  it('treats a closed popup as submitted', () => {
    expect(isComplaintSubmitted(false)).toBe(true);
  });
});
