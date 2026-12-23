/**
 * 代表作の工程図。書いてある技術名・失敗時の動きは、各作品の本文にある事実だけにする。
 * kind: auto=自動 / human=人が見る・決める / store=保存先
 */
export interface Step {
  label: string;
  tech?: string;
  kind?: 'auto' | 'human' | 'store';
  /** 図の下に添える補足。fail=うまくいかないときの動き */
  note?: { type: 'fail' | 'human' | 'info'; text: string };
}

export interface Diagram {
  title: string;
  /** トップのカードに出す短い工程名 */
  mini: { label: string; human?: boolean }[];
  rows: { name?: string; steps: Step[] }[];
}

export const diagrams: Record<string, Diagram> = {
  'c7-sns-pipeline': {
    title: '投稿が生成されてから出るまで',
    mini: [{ label: '生成' }, { label: '規則で検査' }, { label: '人が承認', human: true }, { label: '投稿' }],
    rows: [
      {
        steps: [
          { label: '本文を生成', tech: 'LLM', note: { type: 'info', text: '英語学習の投稿文を書く' } },
          {
            label: '規則で検査',
            tech: '決定的バリデータ',
            note: { type: 'fail', text: '投稿へ進めず、生成に差し戻してつくり直す' },
          },
          {
            label: '人が承認',
            tech: '専用UIで目視確認',
            kind: 'human',
            note: { type: 'human', text: '1週間分をまとめて確認・承認してから投稿へ進める' },
          },
          { label: '投稿', tech: 'X / Instagram / TikTok', kind: 'store', note: { type: 'info', text: 'Boost の運用アカウント' } },
        ],
      },
    ],
  },
  'c6-en-clip': {
    title: '素材を選んでから公開するまで',
    mini: [
      { label: '素材選び', human: true },
      { label: '文字起こし' },
      { label: '編集' },
      { label: '検査' },
      { label: '人が承認', human: true },
    ],
    rows: [
      {
        name: '素材から編集の設計まで',
        steps: [
          {
            label: '素材を選ぶ',
            tech: 'sources.jsonl',
            kind: 'human',
            note: { type: 'human', text: '利用できる根拠を確かめ、license 欄に書く' },
          },
          { label: '動画を取得', tech: 'yt-dlp' },
          { label: '文字起こし', tech: 'faster-whisper', note: { type: 'info', text: '手元の端末で動き、APIキーは不要' } },
          {
            label: '編集を設計',
            tech: 'LLM（差し替え可）',
            note: { type: 'fail', text: 'deterministic_draft.py が機械的に下書きし、最後まで進める' },
          },
        ],
      },
      {
        name: '検査から公開まで',
        steps: [
          {
            label: '構造と安全を検査',
            tech: 'validate_clip_spec.py / safety_check.py',
            note: { type: 'fail', text: '動画にせずに止める。権利の根拠が空なら警告を出す' },
          },
          {
            label: '字幕を焼き込む',
            tech: 'ffmpeg',
            note: { type: 'fail', text: '直したい動画だけを、fix.sh でつくり直す' },
          },
          { label: '非公開で保存', tech: 'YouTube Data API', kind: 'store' },
          {
            label: '人が見て公開',
            tech: 'publish.sh',
            kind: 'human',
            note: { type: 'human', text: '完成動画をまとめて確認し、承認したものだけ公開する' },
          },
        ],
      },
    ],
  },
  'c8-minutes-multi-agent': {
    title: '会議録が Notion にたまるまで',
    mini: [{ label: '会議録' }, { label: '要約' }, { label: '論点抽出' }, { label: '同期' }, { label: 'Notion' }],
    rows: [
      {
        steps: [
          { label: '会議録', tech: 'Fireflies', kind: 'store', note: { type: 'info', text: '会議の記録が入力になる' } },
          { label: '要約', tech: 'エージェント 1', note: { type: 'info', text: '会議録を整理する' } },
          { label: 'インサイト抽出', tech: 'エージェント 2', note: { type: 'info', text: '論点を構造化する' } },
          { label: '同期', tech: 'エージェント 3', note: { type: 'info', text: 'Notion へ書き込む' } },
          { label: '蓄積', tech: 'Notion API', kind: 'store', note: { type: 'info', text: 'あとから見られる形でたまる' } },
        ],
      },
    ],
  },
  'p4-recall-anki-pwa': {
    title: 'オフラインの操作がクラウドに届くまで',
    mini: [{ label: '復習', human: true }, { label: '端末保存' }, { label: '送信待ち' }, { label: '検証' }, { label: '正本' }],
    rows: [
      {
        steps: [
          {
            label: '復習・編集する',
            tech: 'React 19 PWA',
            kind: 'human',
            note: { type: 'human', text: '4段階で自己評価。次の出題日は ts-fsrs が決める' },
          },
          {
            label: '端末に保存',
            tech: 'Dexie (IndexedDB)',
            kind: 'store',
            note: { type: 'info', text: '通信がなくても、画面と復習は止まらない' },
          },
          {
            label: '送信待ちに積む',
            tech: 'operationId + outbox',
            note: { type: 'fail', text: '端末内の順番を保ったまま、つながったら自動で再送する' },
          },
          {
            label: 'サーバーで検証',
            tech: 'Zod / Change Log',
            note: { type: 'fail', text: '同じ操作が二度届いても、一意制約で重ねて適用しない' },
          },
          {
            label: '正本に反映',
            tech: 'Cloudflare D1 / R2',
            kind: 'store',
            note: { type: 'info', text: 'カードと履歴は D1、メディアは R2' },
          },
        ],
      },
    ],
  },
};
