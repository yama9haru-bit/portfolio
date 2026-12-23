import { defineCollection, z } from 'astro:content';
import { categories } from '../data/categories';

/**
 * 作品の情報は src/content/projects/*.md だけに書く（一覧・詳細・カテゴリの全ページがここを読む）。
 *
 * tier  : 掲載の優先度。画面には印として出さない。S=代表作（大きいカード）、A=一覧の先頭、B=その後
 * order : 代表作（S）の並び順。A・B は新しい順に並び、日付が同じときだけ order を使う
 */
const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(categories),
    date: z.string(),
    techStack: z.array(z.string()),
    description: z.string(),
    clientValue: z.string(),
    highlights: z.array(z.string()),
    /** 数字や事実で言える成果だけ。行数や状態は deliverable / status に書く */
    outcome: z.string().optional(),
    deliverable: z.string().optional(),
    order: z.number(),
    tier: z.enum(['S', 'A', 'B']),
    /** 一覧に出す1行の要点 */
    summary: z.string().max(32),
    /** 担当範囲 */
    role: z.string(),
    /** 状態。確かめた時点が分かるように書く */
    status: z.string(),
    /** 表示する時期。省略時は date の年月 */
    period: z.string().optional(),
    /** 実在を確かめた公開URLだけを載せる */
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    linkNote: z.string().default('公開リンクなし。詳細は相談時に共有'),
  }),
});

const participations = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    period: z.string(),
    techStack: z.array(z.string()),
    description: z.string(),
    highlights: z.array(z.string()),
    outcome: z.string().optional(),
  }),
});

export const collections = { projects, participations };
