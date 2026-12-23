import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getProjects } from '../src/data/projects';
import { categorySlugs, categories, groups } from '../src/data/categories';

const repoRoot = process.cwd();

function walkFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];

  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? walkFiles(path) : [path];
  });
}

describe('category slugs', () => {
  it('should have exactly 7 category slugs', () => {
    expect(Object.keys(categorySlugs)).toHaveLength(7);
  });

  it('all category slugs should be non-empty URL-safe strings', () => {
    for (const [category, slug] of Object.entries(categorySlugs)) {
      expect(typeof slug).toBe('string');
      expect(slug.length).toBeGreaterThan(0);
      // URL-safe: lowercase letters, numbers, hyphens only
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('all category slugs should be unique', () => {
    const slugs = Object.values(categorySlugs);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('all categories in categorySlugs should match the 7 defined categories', () => {
    for (const category of Object.keys(categorySlugs)) {
      expect(categories).toContain(category);
    }
  });

  it('keeps the published category URLs', () => {
    expect(Object.values(categorySlugs).sort()).toEqual([
      'ai-agent-infra',
      'ai-business',
      'ai-engineering',
      'ai-product',
      'ai-skills',
      'content-automation',
      'market-research',
    ]);
  });

  it('puts every category in exactly one filter group', () => {
    expect(groups.flatMap((g) => [...g.categories]).sort()).toEqual([...categories].sort());
  });
});

describe('project routing', () => {
  it('uses the slug as a base-aware URL', async () => {
    for (const p of await getProjects()) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
      expect(p.url).toBe(`/portfolio/projects/${p.slug}/`);
    }
  });
});

describe('public source content', () => {
  const sources = ['src/pages', 'src/content', 'src/components', 'src/layouts', 'src/data'].flatMap((d) => walkFiles(join(repoRoot, d)));

  // 掲載してよい社名は RightTouch・Gaiax・プロモツール・Boost・choco（2026-12-23 本人承認）
  it('does not contain phone numbers, credentials or quoted prices', () => {
    for (const file of sources) {
      const content = readFileSync(file, 'utf8');
      expect(content, file).not.toMatch(/\b0\d{1,4}-\d{1,4}-\d{3,4}\b/);
      expect(content, file).not.toMatch(/\b(sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}|AIza[\w-]{30,}|xox[bp]-)/);
      expect(content, file).not.toMatch(/\d+\s*[-–〜]\s*\d+\s*万円/);
    }
  });

  it('does not use vague buzzwords in visible text', () => {
    for (const file of sources) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/AI-native|AI-driven|AI-DX|business領域|倍速/);
    }
  });

  it('uses portfolio-base-aware header navigation links', () => {
    const baseLayout = readFileSync(join(repoRoot, 'src/layouts/Base.astro'), 'utf8');

    expect(baseLayout).not.toContain('href="/"');
    expect(baseLayout).not.toContain('href="/about"');
    expect(baseLayout).not.toContain('href="/services"');
  });

  it('all internal links in components/layouts start with /portfolio', () => {
    const files = [join(repoRoot, 'src/components'), join(repoRoot, 'src/layouts'), join(repoRoot, 'src/pages')]
      .flatMap(walkFiles)
      .filter((f) => f.endsWith('.astro'));
    expect(files.length).toBeGreaterThan(0);

    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      // root-relative hrefs must be base-path-aware; external/fragment/variable hrefs are fine
      const badLinks = content.match(/href=("\/(?!portfolio)|\{`\/(?!portfolio))[^\s>]*/g);
      expect(badLinks, `${file} has non-base-aware link: ${badLinks?.join(', ')}`).toBeNull();
    }
  });
});