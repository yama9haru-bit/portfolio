import { getViteConfig } from 'astro/config';

// 作品の .md を、本番と同じ astro:content 経由（スキーマ検査つき）で読む
export default getViteConfig({
  test: {
    globals: true,
  },
} as Parameters<typeof getViteConfig>[0]);
