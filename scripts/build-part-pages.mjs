// BENCHCORE パーツ別ページ生成スクリプト
//
// Vercelのビルド時に実行され、公開済みGoogleスプレッドシートのCSVから
//   /cpu/<slug>/index.html  /gpu/<slug>/index.html  （パーツごとのページ）
//   /cpu/index.html         /gpu/index.html         （一覧ページ）
// を生成する。生成物はビルド成果物なのでgitには入れない（.gitignore 参照）。
//
// 数値はスプレッドシートの値をそのまま使う。CSVの列の読み方は index.html の
// loadSheet() と同じルールにしてあるので、サイト本体と同じ数字が出る。
//
// 環境変数:
//   SITE_URL       本番URL（例: https://example.vercel.app）。設定すると canonical / og:url を出力
//   CPU_CSV, GPU_CSV  CSVの取得元を差し替える（URL またはローカルファイルパス。テスト用）
//
// CSVが取れなかったときは失敗終了する。Vercelはビルド失敗時に本番を差し替えないので、
// 一覧へのリンクが404になった状態で公開されることはない。

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// index.html の SHEET_CPU_URL / SHEET_GPU_URL と同じ
const SHEET_CPU_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTnE_b6Hea4Igz7EQpbqgEovaQOrbRA7kOCV3gzfZNH5f_Te8KPANXmO3nf5InDINw3JIzTq_CGEYJ-/pub?output=csv';
const SHEET_GPU_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTWy_y9KV-3cBzUgvdzf6Ww_kzzw5nKopwJYhiSAgbHmjNrUR7q2BM9yMYNroIu_EyxWdBFCBufsv51/pub?output=csv';

const SITE_URL = (process.env.SITE_URL || '').replace(/\/+$/, '');

// ---------- CSV ----------
async function loadText(src) {
  if (/^https?:\/\//.test(src)) {
    const res = await fetch(src, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${src}`);
    return await res.text();
  }
  return await readFile(src, 'utf8');
}

// index.html の parseCSV と同じ挙動
function parseCSV(text) {
  const lines = text.replace(/\r/g, '').trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
  return {
    headers,
    rows: lines.slice(1).map(line => {
      const cols = [];
      let cur = '', inQ = false;
      for (let i = 0; i < line.length; i++) {
        if (line[i] === '"') { inQ = !inQ; continue; }
        if (line[i] === ',' && !inQ) { cols.push(cur.trim()); cur = ''; continue; }
        cur += line[i];
      }
      cols.push(cur.trim());
      const obj = {};
      headers.forEach((h, i) => obj[h] = (cols[i] || '').replace(/^"|"$/g, '').trim());
      return obj;
    }).filter(r => r[headers[0]]),
  };
}

const num = v => parseInt(String(v || '').replace(/[^0-9]/g, ''), 10) || 0;

// index.html の loadSheet() と同じ列マッピング
function toParts({ headers, rows }, isGpu) {
  const keys = headers;
  const col = cands => keys.find(k => cands.some(c => k.toLowerCase().includes(c.toLowerCase())));
  const c = {
    name: col(['CPU名', 'GPU名', '名前', 'name']) || keys[0],
    score: col(['3DMark Time Spy', 'PassMark', '3DMark', 'スコア', 'score', 'Score', 'TimeSpy', 'Time Spy']),
    price: col(['価格', 'price', 'Price']),
    tdp: col(['TDP', 'tdp', '消費電力']),
    core: col(['コア数', 'コア', 'core']),
    socket: col(['ソケット', 'socket', 'Socket']),
    vram: col(['VRAM', 'vram', 'メモリ']),
  };
  const parts = rows.map(r => {
    const name = r[c.name] || '';
    const score = num(r[c.score]);
    if (!name || !score) return null;
    const p = { name, score, price: num(r[c.price]), tdp: num(r[c.tdp]), raw: r };
    if (isGpu) {
      p.maker = name.includes('Radeon') || name.includes('RX') ? 'AMD' : name.includes('Arc') ? 'Intel' : 'NVIDIA';
      p.vram = r[c.vram] || '';
    } else {
      p.maker = name.includes('Ryzen') || name.includes('AMD') ? 'AMD' : name.includes('Apple') ? 'Apple' : 'Intel';
      p.cores = num(r[c.core]);
      p.socket = r[c.socket] || '';
    }
    return p;
  }).filter(Boolean).sort((a, b) => b.score - a.score);
  return { parts, cols: c, headers };
}

// ---------- URL ----------
function slugify(name, isGpu) {
  let s = name.normalize('NFKC').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (isGpu) s = s.replace(/^(nvidia-)?geforce-/, '').replace(/^(amd-)?radeon-/, '').replace(/^intel-/, '');
  return s;
}

function assignSlugs(parts, isGpu) {
  const used = new Set();
  parts.forEach((p, i) => {
    let s = slugify(p.name, isGpu) || `part-${i + 1}`;
    let n = 2;
    const base = s;
    while (used.has(s)) s = `${base}-${n++}`;
    used.add(s);
    p.slug = s;
  });
}

// ---------- HTML ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const yen = n => `¥${n.toLocaleString('ja-JP')}`;
const jsonLd = obj => JSON.stringify(obj).replace(/</g, '\\u003c');

const CSS = `
:root{--bg:#080b10;--surface:#0d1117;--surface2:#161b22;--border:#21262d;--accent:#f78166;--accent2:#58a6ff;--accent3:#3fb950;--text:#e6edf3;--text2:#8b949e;--text3:#6e7681}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Noto Sans JP','Hiragino Sans','Yu Gothic',system-ui,sans-serif;background:var(--bg);color:var(--text);line-height:1.7}
a{color:var(--accent2);text-decoration:none}a:hover{text-decoration:underline}
header{border-bottom:1px solid var(--border);background:var(--surface);padding:0 16px}
.bar{max-width:880px;margin:0 auto;height:56px;display:flex;align-items:center;gap:20px}
.logo{font-weight:700;font-size:20px;letter-spacing:3px;color:var(--text)}.logo span{color:var(--accent)}
.bar nav{display:flex;gap:16px;font-size:13px}.bar nav a{color:var(--text2)}
main{max-width:880px;margin:0 auto;padding:24px 16px 48px}
.crumb{font-size:12px;color:var(--text3);margin-bottom:16px}.crumb a{color:var(--text2)}
h1{font-size:26px;line-height:1.4;margin-bottom:12px}
h2{font-size:18px;margin:32px 0 12px;padding-left:10px;border-left:3px solid var(--accent)}
.lead{color:var(--text2);margin-bottom:20px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.stat{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:14px}
.stat b{display:block;font-size:22px;font-family:ui-monospace,'JetBrains Mono',monospace}
.stat small{color:var(--text2);font-size:12px}
.meter{height:8px;background:var(--surface2);border-radius:4px;overflow:hidden;margin-top:8px}
.meter i{display:block;height:100%;background:linear-gradient(90deg,var(--accent2),var(--accent))}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:10px 12px;border-bottom:1px solid var(--border);text-align:left}
th{color:var(--text2);font-weight:500;width:40%}
.list td,.list th{width:auto}.list td.n{font-family:ui-monospace,monospace;text-align:right}
.cta{display:inline-block;margin-top:24px;padding:10px 18px;border-radius:6px;background:var(--accent);color:#000;font-weight:700}
.cta:hover{text-decoration:none;opacity:.9}
.note{margin-top:32px;font-size:12px;color:var(--text3)}
footer{border-top:1px solid var(--border);background:var(--surface);padding:20px 16px;font-size:12px;color:var(--text3);text-align:center}
@media (max-width:600px){h1{font-size:21px}.bar nav{display:none}th,td{padding:8px 6px}}
`;

function layout({ title, description, urlPath, body, jsonLdObjs = [] }) {
  const canonical = SITE_URL ? `${SITE_URL}${urlPath}` : '';
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#080b10">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">\n<meta property="og:url" content="${esc(canonical)}">\n` : ''}<meta property="og:type" content="article">
<meta property="og:site_name" content="BENCHCORE">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta name="twitter:card" content="summary">
<style>${CSS}</style>
${jsonLdObjs.map(o => `<script type="application/ld+json">${jsonLd(o)}</script>`).join('\n')}
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<header><div class="bar"><a class="logo" href="/">BENCH<span>CORE</span></a><nav><a href="/cpu/">CPU一覧</a><a href="/gpu/">GPU一覧</a><a href="/">比較・PC構成ビルダー</a></nav></div></header>
<main>
${body}
</main>
<footer>BENCHCORE — PCパーツ性能比較 · <a href="/cpu/">CPU一覧</a> · <a href="/gpu/">GPU一覧</a></footer>
</body>
</html>
`;
}

function partPage(p, rank, all, kind, dataset, builtAt) {
  const isGpu = kind === 'gpu';
  const label = isGpu ? 'GPU' : 'CPU';
  const scoreLabel = dataset.cols.score || 'スコア';
  const top = all[0].score;
  const pct = Math.round(p.score / top * 100);
  const perK = p.price ? (p.score / (p.price / 1000)) : 0;

  const specBits = [];
  if (isGpu && p.vram) specBits.push(`VRAM ${p.vram}`);
  if (!isGpu && p.cores) specBits.push(`${p.cores}コア`);
  if (p.tdp) specBits.push(`TDP ${p.tdp}W`);
  if (p.price) specBits.push(`参考価格${yen(p.price)}`);

  const title = `${p.name}の性能・ベンチマークスコア（${label}ランキング${rank}位）| BENCHCORE`;
  const description = `${p.name}の${scoreLabel}スコアは${p.score.toLocaleString('ja-JP')}。BENCHCORE掲載の${label} ${all.length}製品中${rank}位。${specBits.join('、')}${specBits.length ? '。' : ''}ランキングや他の${label}との比較もできます。`;

  // スプレッドシートの全列を仕様表として出す（名前の列以外）
  const specRows = dataset.headers
    .filter(h => h !== dataset.cols.name && (p.raw[h] || '') !== '')
    .map(h => `<tr><th>${esc(h)}</th><td>${esc(p.raw[h])}</td></tr>`).join('');

  const props = [{ '@type': 'PropertyValue', name: scoreLabel, value: p.score }];
  if (p.tdp) props.push({ '@type': 'PropertyValue', name: 'TDP', value: p.tdp, unitText: 'W' });
  if (isGpu && p.vram) props.push({ '@type': 'PropertyValue', name: 'VRAM', value: p.vram });
  if (!isGpu && p.cores) props.push({ '@type': 'PropertyValue', name: 'コア数', value: p.cores });
  const product = {
    '@context': 'https://schema.org', '@type': 'Product',
    name: p.name,
    brand: { '@type': 'Brand', name: p.maker },
    category: isGpu ? 'グラフィックボード' : 'CPU',
    description,
    additionalProperty: props,
  };
  if (SITE_URL) product.url = `${SITE_URL}/${kind}/${p.slug}/`;

  const body = `<div class="crumb"><a href="/">BENCHCORE</a> › <a href="/${kind}/">${label}一覧</a> › ${esc(p.name)}</div>
<h1>${esc(p.name)} の性能・ベンチマーク</h1>
<p class="lead">${esc(p.name)}の${esc(scoreLabel)}スコアは <b>${p.score.toLocaleString('ja-JP')}</b>。BENCHCOREに掲載している${label} ${all.length}製品のなかで <b>${rank}位</b> です。</p>
<div class="stats">
  <div class="stat"><small>${esc(scoreLabel)}</small><b>${p.score.toLocaleString('ja-JP')}</b><div class="meter"><i style="width:${pct}%"></i></div><small>1位（${esc(all[0].name)}）を100とすると ${pct}</small></div>
  <div class="stat"><small>${label}ランキング</small><b>${rank} / ${all.length}位</b></div>
  ${p.price ? `<div class="stat"><small>参考価格</small><b>${yen(p.price)}</b></div>` : ''}
  ${perK ? `<div class="stat"><small>1,000円あたりのスコア</small><b>${perK.toFixed(1)}</b></div>` : ''}
</div>
<h2>${esc(p.name)} のスペック</h2>
<table>${specRows}</table>
<a class="cta" href="/">ほかの${label}と比較する・PC構成を組む →</a>
<p class="note">スコア・価格はBENCHCOREのデータシートの値です（${builtAt}時点）。価格は変動するため、購入前に販売店で確認してください。</p>`;

  return layout({ title, description, urlPath: `/${kind}/${p.slug}/`, body, jsonLdObjs: [product] });
}

function listPage(all, kind, dataset, builtAt) {
  const isGpu = kind === 'gpu';
  const label = isGpu ? 'GPU' : 'CPU';
  const scoreLabel = dataset.cols.score || 'スコア';
  const title = `${label}性能ランキング一覧（${all.length}製品）| BENCHCORE`;
  const description = `${label} ${all.length}製品を${scoreLabel}スコア順に一覧で比較。1位は${all[0].name}。各${label}のスペック・参考価格・1,000円あたりのスコアを確認できます。`;
  const rows = all.map((p, i) => `<tr><td class="n">${i + 1}</td><td><a href="/${kind}/${p.slug}/">${esc(p.name)}</a></td><td class="n">${p.score.toLocaleString('ja-JP')}</td><td class="n">${p.price ? yen(p.price) : '-'}</td></tr>`).join('\n');
  const body = `<div class="crumb"><a href="/">BENCHCORE</a> › ${label}一覧</div>
<h1>${label}性能ランキング一覧</h1>
<p class="lead">BENCHCOREに掲載している${label} ${all.length}製品を${esc(scoreLabel)}スコアの高い順に並べています。製品名を押すと詳しいスペックが見られます。</p>
<table class="list"><thead><tr><th>順位</th><th>${label}</th><th>${esc(scoreLabel)}</th><th>参考価格</th></tr></thead><tbody>
${rows}
</tbody></table>
<a class="cta" href="/">2製品を比較する・PC構成を組む →</a>
<p class="note">スコア・価格はBENCHCOREのデータシートの値です（${builtAt}時点）。</p>`;
  return layout({ title, description, urlPath: `/${kind}/`, body });
}

// ---------- main ----------
async function build(kind, src) {
  const isGpu = kind === 'gpu';
  const dataset = toParts(parseCSV(await loadText(src)), isGpu);
  const all = dataset.parts;
  if (!all.length) throw new Error(`${kind}: 有効な行が0件（列名が変わった可能性）`);
  if (!dataset.cols.score) throw new Error(`${kind}: スコア列が見つからない`);
  assignSlugs(all, isGpu);

  const builtAt = new Date().toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo', year: 'numeric', month: 'long', day: 'numeric' });
  const outDir = path.join(ROOT, kind);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'index.html'), listPage(all, kind, dataset, builtAt));
  for (const [i, p] of all.entries()) {
    const dir = path.join(outDir, p.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), partPage(p, i + 1, all, kind, dataset, builtAt));
  }
  console.log(`✓ ${kind}: ${all.length}ページ生成（スコア列: ${dataset.cols.score}）`);
  return all.length;
}

try {
  await build('cpu', process.env.CPU_CSV || SHEET_CPU_URL);
  await build('gpu', process.env.GPU_CSV || SHEET_GPU_URL);
} catch (e) {
  console.error('パーツページの生成に失敗:', e.message);
  process.exit(1);
}
