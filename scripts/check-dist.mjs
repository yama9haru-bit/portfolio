// ビルド後の配信物を調べる：サイト内のリンク切れ（#位置を含む）、ファイル名や避ける言葉の露出、head の必須項目
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const origin = 'https://yama9haru-bit.github.io';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(dist).filter((f) => f.endsWith('.html'));
const problems = [];
let links = 0;

const resolve = (path) => {
  const p = join(dist, decodeURIComponent(path.replace(/^\/portfolio/, '')));
  if (existsSync(p) && statSync(p).isFile()) return p;
  const index = join(p, 'index.html');
  return existsSync(index) ? index : null;
};

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const name = relative(dist, file);
  const visible = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  for (const re of [/[\w-]+\.md\b/g, /AI-native|AI-driven|AI-DX/g, /undefined|\[object/g]) {
    const text = re.source.includes('.md') ? visible.replaceAll('SKILL.md', '') : visible;
    for (const m of text.match(re) ?? []) problems.push(`${name}: 「${m}」が出ている`);
  }
  const redirect = html.includes('http-equiv="refresh"');
  if (!redirect) {
    for (const need of ['name="description"', 'og:title', 'og:description', 'og:image"', 'twitter:card', 'favicon.svg', '山尾陽飛</title>']) {
      if (!html.includes(need) && !(need.startsWith('山尾') && name === 'index.html')) problems.push(`${name}: ${need} がない`);
    }
    if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${name}: h1 が1つではない`);
  }
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"|content="((?:https:)[^"]+)"/g)].map((m) => (m[1] ?? m[2]).replaceAll('&amp;', '&').replace(origin, ''));
  if (redirect) refs.push(html.match(/url=([^"]+)"/)[1].replace(origin, ''));
  for (const ref of refs) {
    if (!/^[/#]/.test(ref)) continue;
    links += 1;
    const url = new URL(ref, `${origin}/portfolio/${name.replace(/index\.html$/, '')}`);
    const target = url.pathname.startsWith('/portfolio') && resolve(url.pathname);
    if (!target) problems.push(`${name}: リンク切れ ${ref}`);
    else if (url.hash && !readFileSync(target, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) problems.push(`${name}: 位置がない ${ref}`);
  }
}

console.log(`${pages.length}ページ、サイト内リンク${links}本を確認。問題 ${problems.length}件`);
for (const p of problems) console.log(`- ${p}`);
process.exit(problems.length ? 1 : 0);
