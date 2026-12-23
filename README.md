# 山尾陽飛の作品と技術

https://yama9haru-bit.github.io/portfolio/

業務の自動化、AIエージェント、アプリの作品を、技術・設計・人が確かめる所まで含めて載せるサイト。Astro 4 で書き出し、GitHub Pages で公開している。人柄や経歴の入口は[名刺サイト](https://portfolio-site-beta-pink-87.vercel.app/)。

## 直す場所

| 直すもの | 場所 |
|---|---|
| 作品の追加・変更 | `src/content/projects/*.md`（ここだけ。一覧・分野別・詳細・件数に反映される） |
| 代表作の工程図 | `src/data/diagrams.ts` |
| 所属・経歴・連絡先 | `src/data/profile.ts`（名刺サイトの `src/data/profile.ts` と一緒に直す） |
| 絞り込みの分野 | `src/data/categories.ts` |
| 色・書体 | `src/styles/global.css`（苔＝つくったもの、藍＝参加したもの。動きは入れない） |
| 共有画像 | `scripts/og-portfolio.html` を 1200×630 で撮り、`public/og-portfolio.png` に置く |

作品の件数を変えたら、名刺サイトの「全◯件」と `tests/projects.test.ts` の件数も直す。

## 確かめる

```sh
npm run test
npm run build
npm run check:dist   # リンク切れ、ファイル名の露出、共有用の情報
```
