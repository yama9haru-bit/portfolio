/**
 * 所属・経歴・連絡先。名刺サイト（kyoto-portfolio の src/data/profile.ts）と同じ事実を書く。
 * 片方を直したら、もう片方も必ず直す。
 */
export const EMAIL = 'yama9haru@gmail.com';
export const CARD_SITE = 'https://portfolio-site-beta-pink-87.vercel.app/';
export const GITHUB = 'https://github.com/yama9haru-bit';

export const affiliation = '京都大学 総合人間学部 ／ 学生AI団体 AHEAD 代表';

export function mailto(subject: string): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export const activities = [
  {
    side: 'learn',
    title: '京都大学 総合人間学部 2年',
    text: '専攻は認知科学 × AI。AIと人間の認知は、どこが同じで、どこが違うのかを学んでいる。',
  },
  {
    side: 'learn',
    title: '学生AI団体 AHEAD 代表',
    text: '東大・京大生などが集まる学生AI団体。ハンズオン形式の勉強会と教材づくりで、AIを実装できるところまで引き上げる場をつくっている。',
  },
  {
    side: 'create',
    title: '株式会社ガイアックス インターン',
    text: '採用チームで、採用フローの自動化を担当。',
  },
  {
    side: 'create',
    title: 'プロモツール インターン',
    text: '製造業系SEO記事の自動作成と執筆を担当。',
  },
  {
    side: 'create',
    title: '受験英語アプリ Boost',
    text: '京大医学部生エンジニア choco と、開発とSNS運用に取り組む。オンボーディングの設計・実装も担当。X フォロワー 8,500+、Instagram 視聴 250万回+、Instagram フォロワー 3,500+。',
  },
  {
    side: 'create',
    title: 'AI受託',
    text: '京都の企業の売上向上と経費削減を、提案から実装まで支援。',
  },
] as const;

export const journey = [
  { period: '高校時代', title: '水球に没頭', text: 'チームスポーツを通じて、粘り強さ・観察力・局面を読む力を鍛えた。' },
  { period: '浪人時代', title: '1年間の宅浪', text: '自分で計画し、実行し、修正する学び方を身につけた。' },
  { period: '2025', title: '京都大学 総合人間学部 入学', text: '理系として入学。認知科学を専攻。' },
  {
    period: '2025.09 – 2026.05',
    title: 'RightTouch 長期インターン',
    text: '社内業務の自動化、n8nのワークフロー、Firefliesの会議録からNotionへ蓄積するパイプラインを担当。',
  },
  { period: '2025 – 現在', title: '学生AI団体 AHEAD 代表', text: '東大・京大生などが集まるAIコミュニティを運営。' },
  { period: '2025.08 – 現在', title: 'プロモツール インターン', text: '製造業系SEO記事の自動作成・執筆。' },
  { period: '2026.08 – 現在', title: '株式会社ガイアックス インターン（採用チーム）', text: '採用フローの自動化。' },
  { period: '2026.08 – 現在', title: '受験英語アプリ Boost', text: 'choco と、開発とSNS運用に取り組む。' },
  { period: '2026.09 – 現在', title: 'AI受託（京都の企業）', text: '売上向上と経費削減を、提案から実装まで支援。' },
] as const;
