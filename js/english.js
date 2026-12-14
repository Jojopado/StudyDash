// 英文（#english）：從最基本的文法一路學到多益 900。目標 prefs.enGoal（預設 900）。
// 36 章分四級（en-b.js 打底、en-v.js 動詞與時態、en-s.js 句子結構、en-x.js 衝 900），每章：講解＋例句（🔊）＋解題口訣＋練習題。
// 作答紀錄 prefs.en[qid] = [答對次數, 答錯次數, 最後一次對不對(1/0)]，qid = 章節 id-題號；跟著帳號同步。
// 錯題本＝最後一次答錯的題；重做答對就離開錯題本。模擬 Part 5：從第 1～3 級隨機抽 30 題，交卷才看答案，成績存 prefs.enMock（最近 20 次）。
import { store, savePrefs } from './store.js';
import { esc, mdLite } from './util.js';
import { say, hasVoice } from './speak.js';
import { CH_B } from './en-b.js';
import { CH_V } from './en-v.js';
import { CH_S } from './en-s.js';
import { CH_X } from './en-x.js';

let ctx = null; // { openSheet, closeSheet, toast, render }
export function initEnglish(c) { ctx = c; }

const CHAPTERS = [...CH_B, ...CH_V, ...CH_S, ...CH_X];
const LEVELS = [
  { lv: 0, name: '第 0 級　打底', desc: '文法忘光也看得懂：詞性、句子骨架、be 動詞、冠詞、代名詞' },
  { lv: 1, name: '第 1 級　動詞與時態', desc: '多益最常考的動詞變化，600～800 分的基本功' },
  { lv: 2, name: '第 2 級　句子結構', desc: '不定詞、動名詞、分詞、連接詞、關係代名詞：讀懂長句' },
  { lv: 3, name: '第 3 級　衝 900', desc: '高分陷阱：詞性判斷、分詞構句、假設、倒裝、商務搭配詞、Part 6' },
];
const L = 'ABCD';
const MOCK_N = 30;

// 每題攤平，帶上章節
const QS = CHAPTERS.flatMap(ch => ch.practice.map((p, i) => ({ ...p, id: `${ch.id}-${i}`, ch })));
const qById = id => QS.find(q => q.id === id);
const chById = id => CHAPTERS.find(c => c.id === id);

export const enUi = {
  tab: 'learn',      // 'learn' | 'wrong' | 'mock'
  ch: null,          // 正在看的章節 id
  run: null,         // { mode:'practice'|'mock', title, ids, idx, picked, answers, startAt, endAt, back }
  result: false,
};

const rec = () => store.prefs.en || {};
const goal = () => store.prefs.enGoal || 900;
const isWrong = r => r && r[2] === 0;
const wrongIds = () => { const r = rec(); return QS.filter(q => isWrong(r[q.id])).map(q => q.id); };

function record(list) { // [{id, ok}]
  const r = { ...rec() };
  for (const { id, ok } of list) {
    const [c, w] = r[id] || [0, 0, 0];
    r[id] = ok ? [c + 1, w, 1] : [c, w + 1, 0];
  }
  savePrefs({ en: r });
}

// 一章的狀態：做過幾題、答對（最後一次）幾題
function chStat(ch) {
  const r = rec();
  let tried = 0, ok = 0;
  ch.practice.forEach((_, i) => { const x = r[`${ch.id}-${i}`]; if (x) { tried++; if (x[2] === 1) ok++; } });
  return { tried, ok, n: ch.practice.length, done: tried === ch.practice.length };
}
const nextCh = () => CHAPTERS.find(c => !chStat(c).done);

function speak(text) {
  if (!say(text, { lang: 'en-US', slow: !!store.prefs.enSlow })) { ctx.toast('這個瀏覽器不能念出聲音'); return; }
  if (!hasVoice('en-US')) ctx.toast('這台裝置沒有英文語音');
}
const fullSentence = q => q.q.replace('___', q.o[q.a]);

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const fmtSec = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// ---------- 畫面 ----------
export function renderEnglish() {
  if (enUi.run) return enUi.result ? resultView() : runView();
  const ch = enUi.ch && chById(enUi.ch);
  if (ch) return chapterView(ch);
  return homeView();
}

function homeView() {
  const done = CHAPTERS.filter(c => chStat(c).done).length;
  const r = rec();
  const tried = QS.filter(q => r[q.id]);
  const okNow = tried.filter(q => r[q.id][2] === 1).length;
  const nx = nextCh();
  const wrong = wrongIds().length;
  const tabs = [['learn', '📚 課程'], ['wrong', `❌ 錯題本${wrong ? ` ${wrong}` : ''}`], ['mock', '⏱️ 模擬 Part 5']];
  const body = enUi.tab === 'wrong' ? wrongView() : enUi.tab === 'mock' ? mockView() : learnView();
  return `<div class="page-head"><div><h1>🇺🇸 英文文法</h1><div class="sub">從最基本開始，一路到多益 ${goal()} 分</div></div>
      <button class="btn small ${store.prefs.enSlow ? 'primary' : ''}" data-action="en-slow" title="念慢一點">🐢 慢速${store.prefs.enSlow ? '開' : '關'}</button></div>
    <section class="card en-hero">
      <div class="en-hero-top"><div><div class="sub">目標</div><div class="en-goal">多益 ${goal()}</div></div>
        <div class="en-stats"><div><b>${done}</b><small>/ ${CHAPTERS.length} 章</small></div>
        <div><b>${tried.length ? Math.round(okNow / tried.length * 100) : 0}%</b><small>答對率</small></div>
        <div><b>${wrong}</b><small>錯題</small></div></div></div>
      <div class="bar en-bar"><span style="width:${done / CHAPTERS.length * 100}%"></span></div>
      ${nx ? `<button class="btn primary en-go" data-action="en-ch" data-id="${nx.id}">▶ ${done ? '繼續' : '開始'}：${esc(nx.title)}</button>`
    : '<div class="sub" style="margin-top:8px">🎉 36 章全部做完了！接下來多做「模擬 Part 5」和錯題本。</div>'}
    </section>
    <div class="seg" style="margin:12px 0">${tabs.map(([k, v]) => `<button class="${enUi.tab === k ? 'on' : ''}" data-action="en-tab" data-t="${k}">${v}</button>`).join('')}</div>
    ${body}`;
}

function learnView() {
  return LEVELS.map(lv => {
    const chs = CHAPTERS.filter(c => c.lv === lv.lv);
    if (!chs.length) return '';
    const d = chs.filter(c => chStat(c).done).length;
    return `<h2 class="quiz-h2">${lv.name} <span class="sub" style="font-weight:400">${d}/${chs.length}</span></h2>
      <div class="sub" style="margin:-4px 2px 8px">${lv.desc}</div>
      <section class="card">${chs.map(c => {
        const s = chStat(c);
        const mark = s.done ? `<span class="en-done">✓ ${s.ok}/${s.n}</span>` : s.tried ? `<span class="sub">${s.tried}/${s.n}</span>` : '';
        return `<div class="ev" data-action="en-ch" data-id="${c.id}">
          <span class="ru-num${s.done ? ' en-num-done' : ''}">${CHAPTERS.indexOf(c) + 1}</span>
          <div class="main"><div class="title">${esc(c.title)}</div><div class="meta">${esc(c.learn)}</div></div>${mark}<span class="fold">›</span></div>`;
      }).join('')}</section>`;
  }).join('') + '<div class="sub" style="margin:10px 2px">照順序讀最順。每章先看講解、聽例句，再做練習；答錯的題目會自動收進錯題本。</div>';
}

function wrongView() {
  const ids = wrongIds();
  if (!ids.length) return '<section class="card"><div class="empty">沒有錯題 👍 做練習時答錯的題目會收在這裡。</div></section>';
  const by = {};
  for (const id of ids) (by[qById(id).ch.id] ||= []).push(id);
  return `<section class="card"><div class="row"><div><b>${ids.length} 題</b><div class="sub">重做答對就會離開錯題本</div></div><span class="spacer"></span>
      <button class="btn primary" data-action="en-wrong-all">▶ 全部重做</button></div></section>
    <section class="card">${Object.entries(by).map(([cid, list]) => {
      const c = chById(cid);
      return `<div class="ev" data-action="en-wrong-ch" data-id="${cid}"><span class="ru-num">${CHAPTERS.indexOf(c) + 1}</span>
        <div class="main"><div class="title">${esc(c.title)}</div><div class="meta">${list.length} 題錯題</div></div><span class="fold">重做 ›</span></div>`;
    }).join('')}</section>`;
}

function mockView() {
  const hist = store.prefs.enMock || [];
  return `<section class="card">
      <h2>⏱️ 模擬 Part 5</h2>
      <div class="sub">多益閱讀 Part 5 是單句填空。這裡從第 1～3 級隨機抽 ${MOCK_N} 題，全部做完交卷才看答案和詳解。
        想衝 ${goal()} 分，目標是 <b>${MOCK_N} 題在 10 分鐘內、錯 2 題以內</b>（留時間給 Part 7 長閱讀）。</div>
      <button class="btn primary" style="margin-top:10px" data-action="en-mock">▶ 開始 ${MOCK_N} 題</button>
    </section>
    ${hist.length ? `<section class="card"><h2>最近的成績</h2>${hist.slice().reverse().map(h => {
      const d = new Date(h.at);
      return `<div class="row en-hist"><span>${d.getMonth() + 1}/${d.getDate()}</span><b>${h.ok}/${h.n}</b>
        <span class="sub">${Math.round(h.ok / h.n * 100)}%</span><span class="spacer"></span><span class="sub">${fmtSec(h.sec)}</span></div>`;
    }).join('')}</section>` : ''}`;
}

function chapterView(ch) {
  const i = CHAPTERS.indexOf(ch), prev = CHAPTERS[i - 1], next = CHAPTERS[i + 1];
  const s = chStat(ch);
  const lvName = LEVELS.find(l => l.lv === ch.lv)?.name || '';
  return `<div class="page-head"><div><button class="btn ghost small" data-action="en-ch" data-id="">← 所有章節</button>
      <h1>${i + 1}. ${esc(ch.title)}</h1><div class="sub">${esc(lvName)} · 學會：${esc(ch.learn)}</div></div>
      <button class="btn small ${store.prefs.enSlow ? 'primary' : ''}" data-action="en-slow">🐢 慢速${store.prefs.enSlow ? '開' : '關'}</button></div>
    ${ch.sections.map((sec, j) => `<section class="card ru-sec">
      <h2 class="ru-h">${j + 1}. ${esc(sec.h)}</h2>
      ${sec.md ? `<div class="md ru-md">${mdLite(sec.md)}</div>` : ''}
      ${sec.ex?.length ? `<div class="en-exs">${sec.ex.map(([en, zh]) => `<button type="button" class="en-ex" data-action="en-say" data-say="${esc(en)}">
        <span class="ru-spk">🔊</span><span class="ru-main"><span class="en-en">${esc(en)}</span><small>${esc(zh)}</small></span></button>`).join('')}</div>` : ''}
    </section>`).join('')}
    ${ch.tips?.length ? `<section class="card ru-sec en-tips"><h2 class="ru-h">🎯 解題口訣</h2>${ch.tips.map(t => `<div class="md-li">• ${esc(t)}</div>`).join('')}</section>` : ''}
    <section class="card ru-sec"><h2 class="ru-h">✏️ 練習 ${s.n} 題</h2>
      <div class="sub" style="margin-bottom:10px">${s.done ? `上次做完：最後一次答對 ${s.ok}/${s.n} 題。` : s.tried ? `做了 ${s.tried}/${s.n} 題。` : '多益風格的選擇題，每題答完馬上看詳解。'}</div>
      <button class="btn primary" data-action="en-practice" data-id="${ch.id}">▶ ${s.tried ? '再做一次' : '開始練習'}</button></section>
    <div class="row wrap" style="margin:4px 0 14px"><span class="spacer"></span>
      ${prev ? `<button class="btn" data-action="en-ch" data-id="${prev.id}">‹ ${esc(prev.title)}</button>` : ''}
      ${next ? `<button class="btn primary" data-action="en-ch" data-id="${next.id}">${esc(next.title)} ›</button>` : ''}</div>`;
}

function optsHtml(q, picked, reveal) {
  return `<div class="quiz-opts">${q.o.map((o, k) => {
    let cls = '';
    if (reveal) cls = k === q.a ? ' ok' : k === picked ? ' bad' : ' dim';
    else if (k === picked) cls = ' on';
    const mark = reveal && k === q.a ? '✓' : reveal && k === picked ? '✕' : '';
    return `<button type="button" class="quiz-opt${cls}" data-action="en-pick" data-i="${k}" ${reveal ? 'disabled' : ''}>
      <span class="quiz-l">${L[k]}</span><span class="quiz-t">${esc(o)}</span><span class="quiz-mark">${mark}</span></button>`;
  }).join('')}</div>`;
}
function explainHtml(q, picked) {
  const ok = picked === q.a;
  return `<div class="quiz-ex${ok ? '' : ' bad'}"><b>${ok ? '✓ 答對了' : `✕ 正確答案是 (${L[q.a]}) ${esc(q.o[q.a])}`}</b><div>${esc(q.e)}</div>
    <button type="button" class="btn small" style="margin-top:8px" data-action="en-say" data-say="${esc(fullSentence(q))}">🔊 聽完整句子</button></div>`;
}
const qText = q => esc(q.q).replace('___', '<span class="en-blank">＿＿＿</span>');

function runView() {
  const R = enUi.run, q = qById(R.ids[R.idx]), n = R.ids.length;
  const mock = R.mode === 'mock';
  const picked = mock ? R.answers[R.idx] : R.picked;
  const reveal = !mock && picked != null;
  const answered = R.answers.filter(x => x != null).length;
  return `<div class="page-head"><div><button class="btn ghost small" data-action="en-quit">✕ 結束</button>
      <h1 style="font-size:18px">${esc(R.title)}</h1></div>
      <div class="sub">${mock ? `<span class="en-clock">${fmtSec(Math.floor((Date.now() - R.startAt) / 1000))}</span> · ` : ''}${R.idx + 1} / ${n}</div></div>
    <div class="bar en-bar" style="margin-bottom:12px"><span style="width:${(R.idx + (reveal ? 1 : 0)) / n * 100}%"></span></div>
    <section class="card quiz-card">
      <div class="sub">${esc(q.ch.title)}</div>
      <div class="quiz-q">${qText(q)}</div>
      ${optsHtml(q, picked, reveal)}
      ${reveal ? explainHtml(q, picked) : ''}
    </section>
    <div class="row quiz-card" style="margin-top:4px">
      ${mock ? `<button class="btn" data-action="en-step" data-dir="-1" ${R.idx ? '' : 'disabled'}>‹ 上一題</button><span class="spacer"></span>
        <span class="sub">已答 ${answered}/${n}</span><span class="spacer"></span>
        ${R.idx < n - 1 ? '<button class="btn" data-action="en-step" data-dir="1">下一題 ›</button>' : ''}
        <button class="btn ${answered === n ? 'primary' : ''}" data-action="en-submit">交卷</button>`
    : `<span class="spacer"></span>${reveal ? `<button class="btn primary" data-action="en-next">${R.idx < n - 1 ? '下一題 ›' : '看結果'}</button>` : '<span class="sub">點選項作答（鍵盤 1～4）</span>'}`}
    </div>`;
}

function resultView() {
  const R = enUi.run, n = R.ids.length;
  const ok = R.ids.filter((id, i) => R.answers[i] === qById(id).a).length;
  const sec = Math.round((R.endAt - R.startAt) / 1000);
  const back = R.back && chById(R.back);
  const nx = back && CHAPTERS[CHAPTERS.indexOf(back) + 1];
  const list = R.ids.map((id, i) => {
    const q = qById(id), p = R.answers[i];
    return `<section class="card quiz-card"><div class="sub">${i + 1}. ${esc(q.ch.title)}</div><div class="quiz-q">${qText(q)}</div>
      ${optsHtml(q, p, true)}${p == null ? '<div class="quiz-ex bad"><b>沒作答</b><div>' + esc(q.e) + '</div></div>' : explainHtml(q, p)}</section>`;
  }).join('');
  return `<div class="page-head"><div><h1>${esc(R.title)}：結果</h1></div></div>
    <section class="card quiz-card en-result"><div class="en-score">${ok}<small> / ${n}</small></div>
      <div class="sub">答對率 ${Math.round(ok / n * 100)}%${R.mode === 'mock' ? ` · 用了 ${fmtSec(sec)}（目標 10:00 內）` : ''}</div>
      <div class="row wrap" style="justify-content:center;margin-top:12px">
        <button class="btn" data-action="en-quit">回到${back ? '章節' : '英文首頁'}</button>
        ${nx ? `<button class="btn primary" data-action="en-ch" data-id="${nx.id}">下一章：${esc(nx.title)} ›</button>` : ''}
      </div></section>
    ${R.mode === 'mock' ? `<h2 class="quiz-h2 quiz-card">每題詳解</h2>${list}` : ''}`;
}

// ---------- 動作 ----------
function start(mode, title, ids, back = null) {
  if (!ids.length) { ctx.toast('沒有題目'); return; }
  enUi.run = { mode, title, ids, idx: 0, picked: null, answers: ids.map(() => null), startAt: Date.now(), endAt: 0, back };
  enUi.result = false;
  ctx.render(); window.scrollTo(0, 0);
}
function pick(i) {
  const R = enUi.run; if (!R || enUi.result) return;
  const q = qById(R.ids[R.idx]);
  if (R.mode === 'mock') { R.answers[R.idx] = i; ctx.render(); return; }
  if (R.picked != null) return;
  R.picked = i; R.answers[R.idx] = i;
  record([{ id: q.id, ok: i === q.a }]);   // savePrefs 會重畫
}
function next() {
  const R = enUi.run; if (!R || R.mode !== 'practice' || R.picked == null) return;
  if (R.idx < R.ids.length - 1) { R.idx++; R.picked = null; ctx.render(); window.scrollTo(0, 0); return; }
  R.endAt = Date.now(); enUi.result = true; ctx.render(); window.scrollTo(0, 0);
}
function submit() {
  const R = enUi.run;
  R.endAt = Date.now();
  const res = R.ids.map((id, i) => ({ id, ok: R.answers[i] === qById(id).a, p: R.answers[i] })).filter(x => x.p != null);
  const ok = res.filter(x => x.ok).length;
  enUi.result = true;
  const hist = [...(store.prefs.enMock || []), { at: Date.now(), ok, n: R.ids.length, sec: Math.round((R.endAt - R.startAt) / 1000) }].slice(-20);
  const r = { ...rec() };
  for (const { id, ok: good } of res) { const [c, w] = r[id] || [0, 0, 0]; r[id] = good ? [c + 1, w, 1] : [c, w + 1, 0]; }
  savePrefs({ en: r, enMock: hist });
  window.scrollTo(0, 0);
}

export const englishActions = {
  'en-tab': el => { enUi.tab = el.dataset.t; ctx.render(); },
  'en-slow': () => savePrefs({ enSlow: !store.prefs.enSlow }),
  'en-ch': el => { enUi.run = null; enUi.result = false; enUi.ch = el.dataset.id || null; ctx.render(); window.scrollTo(0, 0); },
  'en-say': el => speak(el.dataset.say),
  'en-practice': el => { const ch = chById(el.dataset.id); start('practice', `練習：${ch.title}`, ch.practice.map((_, i) => `${ch.id}-${i}`), ch.id); },
  'en-wrong-all': () => start('practice', '錯題重做', shuffle(wrongIds())),
  'en-wrong-ch': el => { const c = chById(el.dataset.id); start('practice', `錯題：${c.title}`, wrongIds().filter(id => qById(id).ch.id === c.id)); },
  'en-mock': () => start('mock', '模擬 Part 5', shuffle(QS.filter(q => q.ch.lv >= 1).map(q => q.id)).slice(0, MOCK_N)),
  'en-pick': el => pick(+el.dataset.i),
  'en-next': next,
  'en-step': el => { const R = enUi.run; R.idx = Math.max(0, Math.min(R.ids.length - 1, R.idx + +el.dataset.dir)); ctx.render(); },
  'en-submit': () => {
    const R = enUi.run, left = R.answers.filter(x => x == null).length;
    if (left && !confirm(`還有 ${left} 題沒作答，確定交卷？`)) return;
    submit();
  },
  'en-quit': () => {
    const R = enUi.run;
    if (R && !enUi.result && R.mode === 'mock' && R.answers.some(x => x != null) && !confirm('離開的話這次模擬不會記錄，確定？')) return;
    enUi.ch = R?.back || enUi.ch; enUi.run = null; enUi.result = false; ctx.render(); window.scrollTo(0, 0);
  },
};

export function englishKey(ev) {
  if (location.hash !== '#english' || !enUi.run || enUi.result) return false;
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return false;
  const k = ev.key.toUpperCase();
  const i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : L.indexOf(k);
  if (k.length === 1 && i >= 0) { pick(i); return true; }
  if (enUi.run.mode === 'practice' && (ev.key === 'Enter' || ev.key === 'ArrowRight' || ev.key === ' ')) { next(); return true; }
  if (enUi.run.mode === 'mock' && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) { englishActions['en-step']({ dataset: { dir: ev.key === 'ArrowRight' ? 1 : -1 } }); return true; }
  return false;
}

// 模擬時每秒更新計時（不整頁重畫）
export function englishTick() {
  const el = document.querySelector('.en-clock');
  if (el && enUi.run?.mode === 'mock' && !enUi.result) el.textContent = fmtSec(Math.floor((Date.now() - enUi.run.startAt) / 1000));
}
