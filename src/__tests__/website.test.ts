import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const VALID_INTERNAL_ROUTES = new Set([
  '/',
  '/ppp',
  '/ppp/topology',
  '/ppp/media',
  '/en',
  '/ar',
  '/zh',
  '/hi',
]);

describe('PAI Website Integrity Suite', () => {
  it('removes nested html/body and placeholder verification from [locale]/layout.tsx', () => {
    const src = fs.readFileSync(path.join(ROOT, 'src/app/[locale]/layout.tsx'), 'utf8');
    expect(src).not.toContain('<html');
    expect(src).not.toContain('<body');
    expect(src).not.toContain('google-site-verification-code');
    expect(src).toContain("locale === 'ar' ? 'rtl' : 'ltr'");
    expect(src).toContain("['en', 'ar', 'zh', 'hi']");
  });

  it('cleans up requestAnimationFrame and WebGLRenderer on unmount in [locale]/page.tsx', () => {
    const src = fs.readFileSync(path.join(ROOT, 'src/app/[locale]/page.tsx'), 'utf8');
    expect(src).toContain('cancelAnimationFrame(threeRafId)');
    expect(src).toContain('cancelAnimationFrame(particleRafId)');
    expect(src).toContain('renderer.dispose()');
    expect(src).toContain('geometry.dispose()');
    expect(src).toContain('material.dispose()');
    expect(src).toContain('useParams()');
  });

  it('contains zero broken internal href links across home, header, and locale pages', () => {
    const files = [
      'src/app/page.tsx',
      'src/components/PAIHeader.tsx',
      'src/app/[locale]/page.tsx',
    ];
    const hrefRegex = /href=["'](\/[^"'#?]*)/g;
    const broken: string[] = [];

    for (const rel of files) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      for (const match of src.matchAll(hrefRegex)) {
        const route = match[1];
        if (!VALID_INTERNAL_ROUTES.has(route)) {
          broken.push(`${rel} -> ${route}`);
        }
      }
    }

    expect(broken).toEqual([]);
  });
});
