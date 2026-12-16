// 劇本（#script）：自己寫的遊戲劇本，分章節讀。內容在 js/script-data.json（由 ItFishesBack/Docs 的 .md 轉出）：
// { books: [{ id, title, sub, ver, chapters: [{ id, part, title, md }] }] }
// 閱讀進度 prefs.scriptRead[劇本id] = { last: 章節id, done: [章節id] }；字的大小 prefs.scriptSize（15～21），跟著帳號同步。
import { store, savePrefs } from './store.js';
import { esc, mdLite } from './util.js';

let ctx = null; // { toast, render }
let data = null, loading = null, failed = false;
export function initScript(c) { ctx = c; }

export const scUi = { book: null, ch: null };

const books = () => data || [];
function load() {
  loading ||= fetch('js/script-data.json').then(x => x.json()).then(d => { data = d.books; failed = false; })
    .catch(() => { failed = true; loading = null; }).finally(() => ctx?.render());
}
const bookById = id => books().find(b => b.id === id);
const readOf = id => ({ last: '', done: [], ...(store.prefs.scriptRead || {})[id] });
const saveRead = (id, patch) => savePrefs({ scriptRead: { ...store.prefs.scriptRead, [id]: { ...readOf(id), ...patch } } });
const size = () => Math.min(21, Math.max(15, store.prefs.scriptSize || 17));

// ---------- 劇本格式 ----------
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const COLORS = ['#60a5fa', '#fbbf24', '#4ade80', '#f472b6', '#c084fc', '#2dd4bf', '#fb923c'];
function speakerColor(name) {
  let h = 0;
  for (const c of name.replace(/（.*/, '')) h = (h * 31 + c.codePointAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}
export function scriptHtml(md) {
  const lines = String(md || '').split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    let m;
    if (!l) continue;
    if (l.startsWith('|')) { // 表格交給 mdLite
      const t = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) t.push(lines[i++]);
      i--;
      out.push(`<div class="md sc-table">${mdLite(t.join('\n'))}</div>`);
    } else if (l.startsWith('>')) { // 錄音帶、選項
      const q = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) q.push(lines[i++].trim().slice(1).trim());
      i--;
      out.push(`<blockquote class="sc-quote">${q.filter(Boolean).map(x => `<p>${inline(x)}</p>`).join('')}</blockquote>`);
    } else if ((m = l.match(/^#{1,3}\s+(.*)/))) out.push(`<h3 class="sc-h">${inline(m[1])}</h3>`);
    else if ((m = l.match(/^【畫面】(.*)/))) out.push(`<div class="sc-shot"><span>🎬 畫面</span>${inline(m[1])}</div>`);
    else if ((m = l.match(/^[-•]\s+(.*)/))) out.push(`<p class="sc-li">・${inline(m[1])}</p>`);
    else if ((m = l.match(/^(\d+)\.\s+(.*)/))) out.push(`<p class="sc-li">${m[1]}. ${inline(m[2])}</p>`);
    else if (/^（.*）$/.test(l)) out.push(`<p class="sc-act">${inline(l)}</p>`);
    // 「**名字**：台詞」。名字後面沒有冒號的粗體是小標
    else if ((m = l.match(/^\*\*([^*]{1,30})\*\*：(.*)/))) out.push(`<p class="sc-line"><b style="color:${speakerColor(m[1])}">${esc(m[1])}</b><span>${inline(m[2])}</span></p>`);
    else if ((m = l.match(/^\*\*([^*]+)\*\*$/))) out.push(`<h4 class="sc-sub">${esc(m[1])}</h4>`);
    else out.push(`<p>${inline(l)}</p>`);
  }
  return out.join('');
}

// ---------- 畫面 ----------
export function renderScript() {
  if (!data) {
    if (failed) return '<section class="card"><div class="empty">劇本載入失敗，請檢查網路。<br><button class="btn" style="margin-top:10px" data-action="sc-retry">再試一次</button></div></section>';
    load();
    return '<div class="sub">載入中…</div>';
  }
  const b = scUi.book && bookById(scUi.book);
  const c = b && b.chapters.find(x => x.id === scUi.ch);
  return c ? chapterView(b, c) : b ? bookView(b) : shelfView();
}

function shelfView() {
  const list = books();
  return `<div class="page-head"><div><h1>🎬 劇本</h1><div class="sub">自己的遊戲故事，分章節讀</div></div></div>
    <section class="card">${list.map(b => {
    const n = b.chapters.length, d = readOf(b.id).done.filter(x => b.chapters.some(c => c.id === x)).length;
    return `<div class="ev" data-action="sc-book" data-id="${esc(b.id)}"><span class="ru-num">📖</span>
      <div class="main"><div class="title">${esc(b.title)}</div><div class="meta">${esc(b.sub || '')}</div></div>
      <span class="sub">${d}/${n} 章</span><span class="fold">›</span></div>`;
  }).join('')}</section>`;
}

function bookView(b) {
  const r = readOf(b.id);
  const parts = [...new Set(b.chapters.map(c => c.part))];
  const last = b.chapters.find(c => c.id === r.last);
  const go = last || b.chapters[0];
  let n = 0;
  return `<div class="page-head"><div><button class="btn ghost small" data-action="sc-book" data-id="">← 所有劇本</button>
      <h1>${esc(b.title)}</h1><div class="sub">${esc(b.sub || '')}${b.ver ? ` · ${esc(b.ver)}` : ''}</div></div></div>
    <button class="btn primary" style="width:100%" data-action="sc-ch" data-id="${esc(go.id)}">▶ ${last ? '繼續讀' : '從頭開始'}：${esc(go.title)}</button>
    ${parts.map(p => `<h2 class="quiz-h2">${esc(p)}</h2><section class="card">${b.chapters.filter(c => c.part === p).map(c => {
    const done = r.done.includes(c.id);
    return `<div class="ev" data-action="sc-ch" data-id="${esc(c.id)}"><span class="ru-num${done ? ' en-num-done' : ''}">${done ? '✓' : ++n && b.chapters.indexOf(c) + 1}</span>
      <div class="main"><div class="title">${esc(c.title)}</div></div>
      <span class="sub">約 ${Math.max(1, Math.round(c.md.length / 400))} 分鐘</span><span class="fold">›</span></div>`;
  }).join('')}</section>`).join('')}`;
}

function chapterView(b, c) {
  const i = b.chapters.indexOf(c), prev = b.chapters[i - 1], next = b.chapters[i + 1];
  return `<div class="page-head"><div><button class="btn ghost small" data-action="sc-ch" data-id="">← 章節</button>
      <h1>${esc(c.title)}</h1><div class="sub">${esc(b.title)} · ${i + 1} / ${b.chapters.length}</div></div>
      <div class="row"><button class="btn small" data-action="sc-size" data-d="-1" aria-label="字小一點">A−</button>
        <button class="btn small" data-action="sc-size" data-d="1" aria-label="字大一點">A＋</button></div></div>
    <article class="card sc-read" style="font-size:${size()}px">${scriptHtml(c.md)}</article>
    <div class="row wrap" style="margin:4px 0 14px">
      ${prev ? `<button class="btn" data-action="sc-ch" data-id="${esc(prev.id)}">‹ 上一章</button>` : ''}<span class="spacer"></span>
      <button class="btn primary" data-action="sc-next">${next ? `讀完，下一章：${esc(next.title)} ›` : '✓ 讀完了'}</button></div>`;
}

function open(id) {
  scUi.ch = id || null;
  if (id) saveRead(scUi.book, { last: id });
  ctx.render();
  window.scrollTo(0, 0);
}

export const scriptActions = {
  'sc-book': el => { scUi.book = el.dataset.id || null; scUi.ch = null; ctx.render(); window.scrollTo(0, 0); },
  'sc-ch': el => open(el.dataset.id),
  'sc-next': () => {
    const b = bookById(scUi.book), i = b.chapters.findIndex(c => c.id === scUi.ch);
    const next = b.chapters[i + 1];
    saveRead(b.id, { done: [...new Set([...readOf(b.id).done, scUi.ch])] });
    open(next?.id);
  },
  'sc-size': el => savePrefs({ scriptSize: Math.min(21, Math.max(15, size() + Number(el.dataset.d))) }),
  'sc-retry': () => { failed = false; ctx.render(); },
};
