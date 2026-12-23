import { describe, it, expect } from 'vitest';
import { readdirSync } from 'node:fs';
import { getProjects } from '../src/data/projects';
import { categories, groups } from '../src/data/categories';
import { diagrams } from '../src/data/diagrams';

// スキーマ（型・必須項目・カテゴリ名）は astro:content が読み込み時に検査する
const projects = await getProjects();
const files = readdirSync('src/content/projects').filter((f) => f.endsWith('.md'));

describe('projects', () => {
  it('loads all 28 projects from the markdown files', () => {
    expect(projects).toHaveLength(28);
    expect(projects.map((p) => p.slug).sort()).toEqual(files.map((f) => f.replace(/\.md$/, '')).sort());
  });

  it('never shows a file name or a management number as the title', () => {
    for (const p of projects) {
      expect(p.title).not.toMatch(/\.md|^[A-Z]\d\b/);
      expect(p.slug).not.toContain('.md');
    }
  });

  it('has well-formed dates and non-empty text', () => {
    for (const p of projects) {
      expect(p.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(p.when).toMatch(/^\d{4}\.\d{2}/);
      const { description, clientValue, role, status, linkNote, outcome, deliverable, highlights } = p.entry.data;
      for (const text of [p.title, p.summary, description, clientValue, role, status, linkNote, ...highlights, ...p.techStack]) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
      for (const text of [outcome, deliverable]) if (text !== undefined) expect(text.trim().length).toBeGreaterThan(0);
    }
  });

  it('features exactly the approved four works, in order', () => {
    expect(projects.filter((p) => p.tier === 'S').map((p) => p.slug)).toEqual([
      'c7-sns-pipeline',
      'c6-en-clip',
      'c8-minutes-multi-agent',
      'p4-recall-anki-pwa',
    ]);
    expect(projects.slice(0, 4).every((p) => p.tier === 'S')).toBe(true);
  });

  it('sorts the rest by tier, then newest first', () => {
    for (const tier of ['A', 'B']) {
      const dates = projects.filter((p) => p.tier === tier).map((p) => p.date);
      expect(dates).toEqual([...dates].sort().reverse());
    }
  });

  it('gives every featured work a diagram', () => {
    expect(Object.keys(diagrams).sort()).toEqual(projects.filter((p) => p.tier === 'S').map((p) => p.slug).sort());
  });

  it('does not present line counts as outcomes', () => {
    for (const p of projects) expect(p.entry.data.outcome ?? '').not.toMatch(/\d+行/);
  });

  it('represents every category, and every group has works', () => {
    expect(new Set(projects.map((p) => p.category)).size).toBe(categories.length);
    const counts = groups.map((g) => projects.filter((p) => p.group === g.id).length);
    expect(counts.every((n) => n > 0)).toBe(true);
    expect(counts.reduce((a, b) => a + b)).toBe(projects.length);
  });
});
