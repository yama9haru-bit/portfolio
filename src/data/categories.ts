export const categories = [
  'AIプロダクト開発',
  'AIエージェント基盤構築',
  '競合調査・市場分析レポート',
  'AIエンジニアリング基盤設計',
  'AIスキル・ツール設計',
  'コンテンツ自動化パイプライン',
  '事業づくり',
] as const;

export type Category = (typeof categories)[number];

/** URLは公開済みのため変えない（表示名だけを変える） */
export const categorySlugs: Record<Category, string> = {
  'AIプロダクト開発': 'ai-product',
  'AIエージェント基盤構築': 'ai-agent-infra',
  '競合調査・市場分析レポート': 'market-research',
  'AIエンジニアリング基盤設計': 'ai-engineering',
  'AIスキル・ツール設計': 'ai-skills',
  'コンテンツ自動化パイプライン': 'content-automation',
  '事業づくり': 'ai-business',
};

/** トップの絞り込みに使う4つのまとまり。どの分野も必ず1つに入る */
export const groups = [
  { id: 'product', label: 'プロダクト', categories: ['AIプロダクト開発'] },
  { id: 'automation', label: '自動化', categories: ['コンテンツ自動化パイプライン'] },
  { id: 'agent', label: 'エージェント基盤', categories: ['AIエージェント基盤構築', 'AIスキル・ツール設計'] },
  {
    id: 'research',
    label: '調査と設計',
    categories: ['競合調査・市場分析レポート', 'AIエンジニアリング基盤設計', '事業づくり'],
  },
] as const satisfies readonly { id: string; label: string; categories: readonly Category[] }[];

export type Group = (typeof groups)[number];

export function groupOf(category: Category): Group {
  return groups.find((g) => (g.categories as readonly Category[]).includes(category))!;
}
