import { getCollection, type CollectionEntry } from 'astro:content';
import { groupOf } from './categories';

/**
 * 作品データの読み出し口。中身は src/content/projects/*.md にだけ書き、ここには書かない。
 * 作品を足すときは .md を1つ追加すれば、一覧・分野別・詳細・件数のすべてに反映される。
 */
export interface Project {
  slug: string;
  url: string;
  title: string;
  summary: string;
  category: CollectionEntry<'projects'>['data']['category'];
  group: string;
  tier: 'S' | 'A' | 'B';
  techStack: string[];
  when: string;
  date: string;
  order: number;
  entry: CollectionEntry<'projects'>;
}

const rank = { S: 0, A: 1, B: 2 };

function toProject(entry: CollectionEntry<'projects'>): Project {
  const d = entry.data;
  return {
    slug: entry.slug,
    url: `/portfolio/projects/${entry.slug}/`,
    title: d.title,
    summary: d.summary,
    category: d.category,
    group: groupOf(d.category).id,
    tier: d.tier,
    techStack: d.techStack,
    when: d.period ?? d.date.slice(0, 7).replace('-', '.'),
    date: d.date,
    order: d.order,
    entry,
  };
}

/** 代表作（掲載順）→ 成果が明確なもの（新しい順）→ そのほか（新しい順） */
export function compareProjects(a: Project, b: Project): number {
  if (a.tier !== b.tier) return rank[a.tier] - rank[b.tier];
  if (a.tier === 'S') return a.order - b.order;
  return b.date.localeCompare(a.date) || a.order - b.order;
}

export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).map(toProject).sort(compareProjects);
}
