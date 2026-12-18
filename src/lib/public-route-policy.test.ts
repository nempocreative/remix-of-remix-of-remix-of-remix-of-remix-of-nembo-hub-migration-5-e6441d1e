import { describe, expect, it } from 'vitest';
import { isRetiredAdminPath } from './public-route-policy';

describe('separate admin site', () => {
  it('retires /admin and its nested pages on the public site', () => {
    expect(isRetiredAdminPath('/admin')).toBe(true);
    expect(isRetiredAdminPath('/admin/acara')).toBe(true);
  });
  it('retires the legacy /cms pages on the public site', () => {
    expect(isRetiredAdminPath('/cms')).toBe(true);
    expect(isRetiredAdminPath('/cms/login')).toBe(true);
  });
  it('retires the removed team workspace', () => {
    expect(isRetiredAdminPath('/team')).toBe(true);
  });
  it('retires the removed backup page', () => {
    expect(isRetiredAdminPath('/backup')).toBe(true);
  });
  it('keeps the home page and digital previews available', () => {
    for (const path of ['/', '/preview/link-bio', '/preview/menu-digital', '/preview/menu-pdf']) {
      expect(isRetiredAdminPath(path)).toBe(false);
    }
  });
});