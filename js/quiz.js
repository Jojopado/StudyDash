// 測驗（#quiz）：證照考古題選擇題（IoT 755 題、RFID／EPC 177 題）。題庫是靜態 JSON（js/quiz-*.json），離線也能做。
// 作答紀錄存在 prefs.quiz[bankId][questionId] = [答對次數, 答錯次數, 最後一次是否答對(1/0), 答錯時選了哪個, 訂正好了(1)]，跟著帳號同步。
// 星號：prefs.quizStar[bankId] = [題目 id…]，每張題目卡右上角 ☆ 按一下打星、再按一下取消；首頁「⭐ 星號題」只做打星的。
// 錯題訂正（mode 'fix'）：先看答案和解析按「訂正好了」，再重做；重做答對就移出錯題本，又答錯就回到待訂正。
import { store, savePrefs } from './store.js';
import { esc } from './util.js';

let ctx = null; // { openSheet, closeSheet, toast, render }
export function initQuiz(c) { ctx = c; window.addEventListener('scroll', syncCur, { passive: true }); }

const BANKS = [
  { id: 'tsmc', file: 'js/quiz-tsmc.json', short: '台積電單字', exam: 20, mins: 10 },   // 官方 288 單字；11/19 遠端面談可能線上英文測驗
  { id: 'rwst', file: 'js/quiz-rwst.json', short: '科技論文寫作', exam: 50, mins: 80 },   // 期中 11/4：50 題 80 分鐘
  { id: 'iot', file: 'js/quiz-iot.json', short: 'IoT 期末證照', exam: 40, mins: 50 },   // 期末＝EPCIE 證照 12/22（正式卷 40 題 50 分鐘）；EPCIE 題庫＋老師給的考古題，重複題已刪
  { id: 'rfid', file: 'js/quiz-rfid.json', short: 'RFID／EPC', exam: 40, mins: 60 },   // GS1 認證考試 40 題、60 分鐘
  { id: 'dc', file: 'js/quiz-dc.json', short: '資料壓縮', exam: 30, mins: 45 },   // 期中 11/5 練習題（Ch1＋Ch5）
];
const BANK_KEY = 'studydash.quiz.bank';
// 拿掉的題庫存在 prefs.quizHidden（跟著帳號同步），題庫檔案不刪，隨時可以加回來
const hiddenSet = () => new Set(store.prefs.quizHidden || []);
const shownBanks = () => { const h = hiddenSet(); const v = BANKS.filter(b => !h.has(b.id)); return v.length ? v : [BANKS[0]]; };
const bankCfg = () => shownBanks().find(b => b.id === quizUi.bank) || shownBanks()[0];
const L = 'ABCD';

const banks = {};       // id -> 題庫資料（載入後）
let loading = null;

export const quizUi = {
  bank: (() => { try { return localStorage.getItem(BANK_KEY) || 'iot'; } catch { return 'iot'; } })(),
  mode: null,           // null | 'practice' | 'exam' | 'result' | 'fix' | 'read'
  set: null,            // 正在做／看的那一小組 { gid, k }（題組每 25 題切一組）
  openG: {},            // 題組展開狀態：題庫/題組 -> true/false（沒按過就只展開做到一半的那個）
  reveal: new Set(),    // 對照看：哪幾題的解答打開了
  from: null,           // 'fix'：從錯題訂正開始的，結束後回錯題訂正
  fixTab: 'todo',       // 錯題訂正：'todo' 待訂正 | 'done' 已訂正、待重做
  fixScope: null,       // 錯題訂正只看某一小組 { gid, k }；null＝整個題庫
  title: '',
  queue: [], idx: 0,
  picks: {},            // 練習模式（整組排成一頁往下捲）：題目 id -> 選了哪個
  answers: [],          // 模擬考：每題選了哪個
  startAt: 0, endAt: 0,
  right: 0, wrong: 0,
};

function load() {
  if (loading) return loading;
  loading = Promise.all(BANKS.map(b => fetch(b.file).then(r => r.json()).then(d => { banks[b.id] = d; })))
    .then(() => ctx.render())
    .catch(e => { loading = null; ctx.toast(`題庫載入失敗：${e.message}`); });
  return loading;
}

const bank = () => banks[bankCfg().id];
// 模擬考出題範圍：題庫 JSON 有 examGroups 就只抽那幾組，沒有就全部
const examQs = () => { const b = bank(), g = b.examGroups; return g ? b.questions.filter(q => g.includes(q.g)) : b.questions; };
const qById = id => bank()?.questions.find(q => q.id === id);
const groupOf = id => bank()?.groups.find(g => g.id === id);
const rec = () => (store.prefs.quiz || {})[bankCfg().id] || {};
const isWrong = r => r && r[2] === 0;
const stars = () => new Set((store.prefs.quizStar || {})[bankCfg().id] || []);
const starQs = () => { const s = stars(); return bank().questions.filter(q => s.has(q.id)); };
function toggleStar(id) {
  const all = { ...(store.prefs.quizStar || {}) }, s = stars();
  const on = !s.has(id);
  if (on) s.add(id); else s.delete(id);
  all[bankCfg().id] = [...s];
  savePrefs({ quizStar: all });   // savePrefs 會觸發重畫
  ctx.toast(on ? '⭐ 打星了，首頁「星號題」可以只做這些' : '取消星號');
}
const starBtn = id => { const on = stars().has(id); return `<button type="button" class="quiz-star ${on ? 'on' : ''}" data-action="quiz-star" data-id="${id}" title="${on ? '取消星號' : '打星號（之後可以只做打星的題目）'}" aria-pressed="${on}">${on ? '★' : '☆'}</button>`; };

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// 題組太長：每 25 題切一小組；最後剩不到 8 題就併進前一組
const SET = 25, TAIL = 8;
const groupQs = gid => bank().questions.filter(q => q.g === gid);
function setsOf(gid) {
  const qs = groupQs(gid), out = [];
  for (let i = 0; i < qs.length; i += SET) out.push(qs.slice(i, i + SET));
  if (out.length > 1 && out[out.length - 1].length < TAIL) { const t = out.pop(); out[out.length - 1].push(...t); }
  return out;
}
const setLabel = set => `第 ${set[0].n}–${set[set.length - 1].n} 題`;
const setTitle = (gid, k) => { const sets = setsOf(gid); return sets.length > 1 ? `${groupOf(gid).name} · ${setLabel(sets[k])}` : groupOf(gid).name; };

const isFixed = r => isWrong(r) && r[4] === 1;

function record(results) { // results: [{id, ok, p}]
  const all = { ...(store.prefs.quiz || {}) };
  const r = { ...(all[bankCfg().id] || {}) };
  for (const { id, ok, p } of results) {
    const [c, w] = r[id] || [0, 0, 0];
    r[id] = ok ? [c + 1, w, 1] : [c, w + 1, 0, p ?? null];
  }
  all[bankCfg().id] = r;
  savePrefs({ quiz: all });
}

// ---------- 畫面 ----------
export function renderQuiz() {
  if (!bank()) { load(); return '<div class="page-head"><div><h1>測驗</h1><div class="sub">題庫載入中…</div></div></div>'; }
  if (quizUi.mode === 'practice') return scrollView();
  if (quizUi.mode === 'exam') return examView();
  if (quizUi.mode === 'result') return resultView();
  if (quizUi.mode === 'fix') return fixView();
  if (quizUi.mode === 'read' && quizUi.set) return readView();
  return homeView();
}

function stats(ids) {
  const r = rec();
  let done = 0, ok = 0, wrong = 0;
  for (const id of ids) {
    const x = r[id];
    if (!x) continue;
    done++;
    if (x[2]) ok++; else wrong++;
  }
  return { done, ok, wrong, total: ids.length };
}

const openKey = gid => `${bankCfg().id}/${gid}`;
const isOpen = (gid, half) => quizUi.openG[openKey(gid)] ?? half?.id === gid;

function homeView() {
  const b = bank();
  const ids = b.questions.map(q => q.id);
  const s = stats(ids);
  const pct = s.done ? Math.round(s.ok / s.done * 100) : 0;
  const r = rec();
  const nStar = starQs().length;
  const half = b.groups.find(g => { const x = stats(groupQs(g.id).map(q => q.id)); return x.done && x.done < x.total; });
  const meter = x => `<div class="progress thin"><div style="width:${Math.round(x.done / x.total * 100)}%"></div></div>`;
  const counts = x => `做過 ${x.done}${x.wrong ? ` · <b class="quiz-bad">錯 ${x.wrong}</b>` : ''}`;
  const groups = b.groups.map(g => {
    const gq = groupQs(g.id);
    const gs = stats(gq.map(q => q.id));
    const resume = gs.done && gs.done < gs.total ? gq.findIndex(q => !r[q.id]) : -1;
    const sets = setsOf(g.id), multi = sets.length > 1;
    const open = multi && isOpen(g.id, half);
    const rows = open ? `<div class="quiz-sets">${sets.map((set, k) => {
      const x = stats(set.map(q => q.id));
      const at = x.done && x.done < x.total ? set.findIndex(q => !r[q.id]) : 0;
      return `<div class="quiz-set">
        <div class="main"><div class="title">${setLabel(set)}${x.done === x.total ? ' <span class="quiz-done">✓</span>' : ''}</div>
          <div class="meta">${set.length} 題 · ${counts(x)}</div>${meter(x)}</div>
        <div class="row quiz-group-btns">
          <button class="btn small ghost" data-action="quiz-read" data-id="${g.id}" data-k="${k}" title="題目在左、解答在右，不計分">📖 對照看</button>
          ${x.wrong ? `<button class="btn small quiz-fix-set" data-action="quiz-fix-set" data-id="${g.id}" data-k="${k}" title="只訂正這組答錯的題目">✏️ 訂正錯的 ${x.wrong} 題</button>` : ''}
          <button class="btn small ${at ? 'primary' : ''}" data-action="quiz-set" data-id="${g.id}" data-k="${k}" data-start="${at}">${at ? `▶ 繼續第 ${set[at].n} 題` : x.done ? '↻ 再做一次' : '▶ 開始'}</button></div></div>`;
    }).join('')}</div>` : '';
    const name = `${esc(g.name)}${g.ref ? ' <span class="badge" title="原卷沒有附答案，答案是講義推定的參考答案">參考答案</span>' : ''}`;
    const main = `<div class="title">${multi ? `<span class="quiz-caret">${open ? '▾' : '▸'}</span> ` : ''}${name}</div>
        <div class="meta">${g.count} 題${multi ? `，分 ${sets.length} 組` : ''} · ${counts(gs)}</div>${meter(gs)}`;
    return `<div class="ev quiz-group">
      ${multi ? `<button type="button" class="main quiz-toggle" data-action="quiz-toggle" data-id="${g.id}" data-open="${open ? 1 : ''}" aria-expanded="${open}">${main}</button>` : `<div class="main">${main}</div>`}
      <div class="row quiz-group-btns">
        ${multi ? '' : `<button class="btn small ghost" data-action="quiz-read" data-id="${g.id}" data-k="0" title="題目在左、解答在右，不計分">📖 對照看</button>`}
        <button class="btn small ghost" data-action="quiz-pickq" data-id="${g.id}" title="選從第幾題開始">＃ 選題</button>
        ${resume >= 0 ? `<button class="btn small primary" data-action="quiz-group" data-id="${g.id}" data-start="${resume}" title="跳到第一題還沒做的">▶ 繼續第 ${gq[resume].n} 題</button>`
          : `<button class="btn small" data-action="quiz-group" data-id="${g.id}">▶ 依序做</button>`}</div></div>${rows}`;
  }).join('');
  const EXAM_SIZE = bankCfg().exam;
  const cur = bankCfg().id;
  const tabs = shownBanks().map(x => `<button type="button" class="${x.id === cur ? 'on' : ''}" style="${x.id === cur ? 'background:var(--accent);border-color:var(--accent)' : ''}" data-action="quiz-bank" data-id="${x.id}">${esc(x.short)}${banks[x.id] ? ` · ${banks[x.id].questions.length}` : ''}</button>`).join('')
    + `<button type="button" data-action="quiz-banks" title="拿掉或加回題庫">⚙ 管理題庫</button>`;
  return `<div class="page-head"><div><h1>測驗</h1><div class="sub">${esc(b.name)} ${esc(b.label || '考古題')} · ${s.total} 題 · 沒網路也能做</div></div></div>
    <div class="chips" style="margin-bottom:12px">${tabs}</div>
    <section class="card">
      <div class="quiz-stats">
        <div><b>${s.done}</b><span>做過 / ${s.total}</span></div>
        <div><b>${pct}%</b><span>最近一次答對率</span></div>
        <div class="${s.wrong ? 'quiz-stat-link' : ''}" ${s.wrong ? 'data-action="quiz-fix"' : ''}><b class="${s.wrong ? 'quiz-bad' : ''}">${s.wrong}</b><span>錯題本${s.wrong ? ' ›' : ''}</span></div>
      </div>
      <div class="progress" style="margin:10px 0 14px"><div style="width:${Math.round(s.done / s.total * 100)}%"></div></div>
      <div class="row wrap">
        <button class="btn primary" data-action="quiz-random">🔀 隨機練習</button>
        <button class="btn" data-action="quiz-new" ${s.done < s.total ? '' : 'disabled'}>🆕 只做沒做過的</button>
        <button class="btn" data-action="quiz-fix" ${s.wrong ? '' : 'disabled'}>✏️ 錯題訂正${s.wrong ? ` ${s.wrong}` : ''}</button>
        <span class="quiz-split"><button class="btn" data-action="quiz-wrong" ${s.wrong ? '' : 'disabled'}>🔁 錯題本</button><button class="btn" data-action="quiz-wrong-pick" title="選從第幾題開始" ${s.wrong ? '' : 'disabled'}>＃</button></span>
        <span class="quiz-split"><button class="btn" data-action="quiz-starred" ${nStar ? '' : 'disabled'} title="只做打星號的題目">⭐ 星號題 ${nStar}</button><button class="btn" data-action="quiz-star-pick" title="選從第幾題開始" ${nStar ? '' : 'disabled'}>＃</button></span>
        <button class="btn" data-action="quiz-exam">📝 模擬考 ${EXAM_SIZE} 題</button>
      </div>
      <div class="sub" style="margin-top:10px">練習：選完馬上看對錯和解析。模擬考：${EXAM_SIZE} 題、${bankCfg().mins} 分鐘${b.examGroups ? `（只從前 ${b.examGroups.length} 組、共 ${examQs().length} 題裡抽）` : ''}，交卷後才看答案。答錯的題目會進錯題本：到「✏️ 錯題訂正」一題一題看解析訂正，再重做，答對就移出。每題右上角的 ☆ 可以打星號，之後按「⭐ 星號題」只做打星的。</div>
    </section>
    <h2 class="quiz-h2">題組</h2>
    <section class="card">${groups}</section>
    <div class="row" style="justify-content:flex-end;margin-top:8px">
      <button class="btn small ghost" data-action="quiz-reset" ${s.done ? '' : 'disabled'}>清除作答紀錄</button></div>`;
}

// 練習：整組排成一頁往下捲著做，左邊選、右邊馬上出解答。隨機練習這種很長的，一頁 25 題
const pageSize = () => quizUi.queue.length < SET + TAIL ? quizUi.queue.length : SET;
function pageInfo() {
  const size = pageSize(), page = Math.floor(quizUi.idx / size);
  return { size, page, from: page * size, ids: quizUi.queue.slice(page * size, (page + 1) * size) };
}

function scrollView() {
  const n = quizUi.queue.length, { size, page, from, ids } = pageInfo();
  const done = Object.keys(quizUi.picks).length;
  const cards = ids.map((id, j) => {
    const q = qById(id), g = groupOf(q.g), p = quizUi.picks[id], shown = p != null;
    return `<section class="card quiz-card quiz-2col quiz-item" data-qid="${id}">
      <div>${starBtn(id)}${quizUi.set ? '' : `<div class="sub">${from + j + 1}／${n} · ${esc(g?.name || '')} 第 ${q.n} 題</div>`}
        <div class="quiz-q">${quizUi.set ? `${q.n}. ` : ''}${esc(q.q)}</div>
        <div class="quiz-opts">${q.o.map((o, i) => (o ? `<button class="quiz-opt ${shown ? (i === q.a ? 'ok' : i === p ? 'bad' : 'dim') : ''}" data-action="quiz-pick" data-id="${id}" data-i="${i}" ${shown ? 'disabled' : ''}>
          <span class="quiz-l">${L[i]}</span><span class="quiz-t">${esc(o)}</span>${shown && i === q.a ? '<span class="quiz-mark">✓</span>' : shown && i === p ? '<span class="quiz-mark">✕</span>' : ''}</button>` : '')).join('')}</div></div>
      ${shown ? `<div class="quiz-ex ${p === q.a ? 'good' : 'bad'}"><b>${p === q.a ? '答對了！' : `答錯了，${g?.ref ? '參考' : '正確'}答案是 ${L[q.a]}`}</b><div>${esc(q.e)}</div></div>`
        : '<div class="quiz-wait">選完答案，解答會出現在這裡</div>'}</section>`;
  }).join('');
  const pageBtn = (d, text) => `<button class="btn ${d > 0 ? 'primary' : ''}" data-action="quiz-page" data-i="${(page + d) * size}">${text}</button>`;
  const last = from + size >= n;
  const nextSet = quizUi.set && setsOf(quizUi.set.gid)[quizUi.set.k + 1];
  requestAnimationFrame(syncCur);
  return `<div class="page-head"><div><button class="btn ghost small" data-action="quiz-exit">← ${quizUi.from === 'fix' ? '返回錯題訂正' : '結束'}</button>
      <h1>${esc(quizUi.title)}</h1></div></div>
    <div class="quiz-bar"><button class="quiz-jump" data-action="quiz-jump" title="跳到別題">做了 ${done} / ${n} ▾</button>
      <div class="progress"><div style="width:${Math.round(done / n * 100)}%"></div></div>
      <span class="sub">✓ ${quizUi.right} · ✕ ${quizUi.wrong}</span></div>
    ${cards}
    <div class="row wrap" style="justify-content:center;margin:16px 0">
      ${page ? pageBtn(-1, '‹ 上一頁') : ''}
      ${last ? `<button class="btn ${nextSet ? '' : 'primary'}" data-action="quiz-finish" ${done ? '' : 'disabled'}>看結果</button>` : pageBtn(1, `下一頁（${from + size + 1}–${Math.min(n, from + 2 * size)}）›`)}
      ${nextSet ? `<button class="btn primary" data-action="quiz-set" data-id="${quizUi.set.gid}" data-k="${quizUi.set.k + 1}">下一組 ${setLabel(nextSet)} ›</button>` : ''}</div>
    <div class="sub quiz-keys">鍵盤：1–4 或 A–D 作答有框線的那題、Enter 捲到下一題</div>`;
}

// 鍵盤作答的對象：畫面上第一題還沒做的（電腦版會加框線）
function curCard() {
  return [...document.querySelectorAll('.quiz-item')].find(el => {
    if (quizUi.picks[el.dataset.qid] != null) return false;
    const b = el.getBoundingClientRect();
    return b.top + b.height / 2 > 60 && b.top < innerHeight - 80;
  });
}
function syncCur() {
  if (quizUi.mode !== 'practice') return;
  const cur = curCard();
  document.querySelectorAll('.quiz-item').forEach(el => el.classList.toggle('cur', el === cur));
}
const cardOf = id => document.querySelector(`.quiz-item[data-qid="${CSS.escape(id)}"]`);
// Enter：畫面上那題做完就捲到下一題沒做的
function nextCard() {
  const left = [...document.querySelectorAll('.quiz-item')].filter(el => quizUi.picks[el.dataset.qid] == null);
  const to = left.find(el => el.getBoundingClientRect().top > 100) || left[0];
  to?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function examView() {
  const q = qById(quizUi.queue[quizUi.idx]);
  const g = groupOf(q.g);
  const n = quizUi.queue.length;
  const picked = quizUi.answers[quizUi.idx];
  const opts = q.o.map((o, i) => (o ? `<button class="quiz-opt ${picked === i ? 'on' : ''}" data-action="quiz-pick" data-i="${i}">
      <span class="quiz-l">${L[i]}</span><span class="quiz-t">${esc(o)}</span></button>` : '')).join('');
  const answered = quizUi.answers.filter(x => x != null).length;
  return `<div class="page-head"><div><button class="btn ghost small" data-action="quiz-exit">← 放棄考試</button>
      <h1>${esc(quizUi.title)}</h1></div>
      <div class="row"><span class="sub" id="quiz-clock">${clock()}</span><button class="btn small primary" data-action="quiz-submit">交卷</button></div></div>
    <div class="flash-progress"><div style="width:${Math.round(quizUi.idx / n * 100)}%"></div></div>
    <div class="sub quiz-pos"><button class="quiz-jump" data-action="quiz-jump" title="跳到別題">${quizUi.idx + 1} / ${n} ▾</button> · 已作答 ${answered} · ${esc(g?.name || '')} 第 ${q.n} 題</div>
    <section class="card quiz-card">
      ${starBtn(q.id)}<div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-opts">${opts}</div>
    </section>
    <div class="flash-grade">
      <button class="btn" data-action="quiz-step" data-dir="-1" ${quizUi.idx ? '' : 'disabled'}>‹ 上一題</button>
      <button class="btn primary" data-action="quiz-step" data-dir="1" ${quizUi.idx < n - 1 ? '' : 'disabled'}>下一題 ›</button>
    </div>
    <div class="sub" style="text-align:center;margin-top:10px">鍵盤：1–4 或 A–D 作答、← → 換題</div>`;
}

function clock() {
  const ms = Math.max(0, quizUi.endAt - Date.now());
  const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60;
  return `⏱ ${m}:${String(s).padStart(2, '0')}`;
}

function resultView() {
  const qs = quizUi.queue.map(qById);
  const exam = quizUi.answers.length > 0;
  const total = qs.length;
  const right = exam ? qs.filter((q, i) => quizUi.answers[i] === q.a).length : quizUi.right;
  const done = exam ? total : quizUi.right + quizUi.wrong;
  const score = done ? Math.round(right / done * 100) : 0;
  const all = exam ? qs.map((q, i) => ({ q, p: quizUi.answers[i] })) : [];
  const wrongList = all.filter(x => x.p !== x.q.a);
  const rightList = all.filter(x => x.p === x.q.a);
  const reviewCard = ({ q, p }) => `<section class="card quiz-card quiz-2col">
      <div>${starBtn(q.id)}<div class="sub">${esc(groupOf(q.g)?.name || '')} 第 ${q.n} 題</div>
      <div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-opts">${q.o.map((o, i) => (o ? `<div class="quiz-opt ${i === q.a ? 'ok' : i === p ? 'bad' : 'dim'}"><span class="quiz-l">${L[i]}</span><span class="quiz-t">${esc(o)}</span></div>` : '')).join('')}</div></div>
      <div class="quiz-ex ${p === q.a ? 'good' : 'bad'}"><b>${p === q.a ? `答對了！答案 ${L[q.a]}` : `${p == null ? '沒作答' : `你選 ${L[p]}`}，答案 ${L[q.a]}`}</b><div>${esc(q.e)}</div></div></section>`;
  const mins = Math.round((quizUi.endAt && exam ? Math.min(Date.now(), quizUi.endAt) : Date.now()) - quizUi.startAt) / 60000;
  const back = quizUi.from === 'fix' ? '回錯題訂正' : '回測驗';
  const nextSet = quizUi.set && setsOf(quizUi.set.gid)[quizUi.set.k + 1];
  const curSet = quizUi.set && setsOf(quizUi.set.gid)[quizUi.set.k];
  const setWrong = curSet ? stats(curSet.map(q => q.id)).wrong : 0;
  return `<div class="page-head"><div><button class="btn ghost small" data-action="quiz-exit">← ${back}</button><h1>${esc(quizUi.title)}</h1></div></div>
    <section class="card flash-done">
      <div style="font-size:44px">${score >= 70 ? '🎉' : '💪'}</div>
      <h2>${right} / ${done} 題答對（${score} 分）</h2>
      <div class="sub">${exam ? `用了 ${Math.max(1, Math.round(mins))} 分鐘` : ''}${score >= 70 ? ' · 及格線一般是 70 分' : ' · 一般及格線是 70 分，再加油'}</div>
      <div class="row wrap" style="justify-content:center;margin-top:14px">
        ${quizUi.from !== 'fix' && setWrong ? `<button class="btn" data-action="quiz-fix-set" data-id="${quizUi.set.gid}" data-k="${quizUi.set.k}">✏️ 訂正這組錯的 ${setWrong} 題</button>`
          : quizUi.from !== 'fix' && stats(bank().questions.map(q => q.id)).wrong ? '<button class="btn" data-action="quiz-fix">✏️ 去訂正錯題</button>' : ''}
        ${nextSet ? `<button class="btn" data-action="quiz-exit">${back}</button>
        <button class="btn primary" data-action="quiz-set" data-id="${quizUi.set.gid}" data-k="${quizUi.set.k + 1}">下一組 ${setLabel(nextSet)} ›</button>`
          : `<button class="btn primary" data-action="quiz-exit">${back}</button>`}</div>
    </section>
    ${wrongList.length ? `<h2 class="quiz-h2">答錯的 ${wrongList.length} 題</h2>${wrongList.map(reviewCard).join('')}` : ''}
    ${rightList.length ? `<h2 class="quiz-h2">答對的 ${rightList.length} 題（也看一下解析）</h2>${rightList.map(reviewCard).join('')}` : ''}`;
}

// 對照看：一組 25 題，題目在左、右邊下拉看解答；只是看，不記錄作答
function readView() {
  const { gid, k } = quizUi.set;
  const sets = setsOf(gid), set = sets[k], g = groupOf(gid);
  const allOpen = set.every(q => quizUi.reveal.has(q.id));
  const step = (d, text) => sets[k + d] ? `<button class="btn" data-action="quiz-read" data-id="${gid}" data-k="${k + d}">${text(setLabel(sets[k + d]))}</button>` : '';
  const cards = set.map(q => {
    const on = quizUi.reveal.has(q.id);
    return `<section class="card quiz-card quiz-2col">
      <div>${starBtn(q.id)}<div class="quiz-q">${q.n}. ${esc(q.q)}</div>
        <div class="quiz-opts">${q.o.map((o, i) => (o ? `<div class="quiz-opt ${on ? (i === q.a ? 'ok' : 'dim') : ''}"><span class="quiz-l">${L[i]}</span><span class="quiz-t">${esc(o)}</span></div>` : '')).join('')}</div></div>
      <div><button type="button" class="quiz-drop" data-action="quiz-reveal" data-id="${q.id}" aria-expanded="${on}"><span>${on ? '▾' : '▸'}</span> ${on ? '收起解答' : '看解答'}</button>
        ${on ? `<div class="quiz-ex"><b>${g.ref ? '參考答案' : '答案'} ${L[q.a]}</b><div>${esc(q.e)}</div></div>` : ''}</div></section>`;
  }).join('');
  return `<div class="page-head"><div><button class="btn ghost small" data-action="quiz-exit">← 返回測驗</button>
      <h1>${esc(setTitle(gid, k))}</h1><div class="sub">對照看 · ${set.length} 題 · 不計分</div></div>
      <div class="row"><button class="btn small" data-action="quiz-reveal-all" data-on="${allOpen ? '' : 1}">${allOpen ? '▸ 全部收起' : '▾ 全部展開'}</button>
        <button class="btn small primary" data-action="quiz-set" data-id="${gid}" data-k="${k}">▶ 做這組</button></div></div>
    ${cards}
    <div class="row wrap" style="justify-content:center;margin:14px 0">${step(-1, t => `‹ ${t}`)}${step(1, t => `${t} ›`)}</div>`;
}

// 錯題訂正：待訂正＝看答案＋解析後按「訂正好了」；已訂正＝等著重做
function fixLists() {
  const r = rec();
  const sc = quizUi.fixScope, inSet = sc && setsOf(sc.gid)[sc.k] ? new Set(setsOf(sc.gid)[sc.k].map(q => q.id)) : null;
  const wrong = bank().questions.filter(q => isWrong(r[q.id]) && (!inSet || inSet.has(q.id)));
  return { r, todo: wrong.filter(q => !isFixed(r[q.id])), done: wrong.filter(q => isFixed(r[q.id])) };
}

function fixView() {
  const { r, todo, done } = fixLists();
  const tab = quizUi.fixTab === 'done' ? 'done' : 'todo';
  const list = tab === 'done' ? done : todo;
  const card = (q, i) => {
    const x = r[q.id], p = x[3], g = groupOf(q.g);
    return `<section class="card quiz-card quiz-2col">
      <div>${starBtn(q.id)}<div class="sub">${i + 1}. ${esc(g?.name || '')} 第 ${q.n} 題 · 錯過 ${x[1]} 次</div>
      <div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-opts">${q.o.map((o, k) => (o ? `<div class="quiz-opt ${k === q.a ? 'ok' : k === p ? 'bad' : 'dim'}"><span class="quiz-l">${L[k]}</span><span class="quiz-t">${esc(o)}</span>${k === q.a ? '<span class="quiz-mark">✓</span>' : k === p ? '<span class="quiz-mark">✕ 你選的</span>' : ''}</div>` : '')).join('')}</div></div>
      <div><div class="quiz-ex bad"><b>${p != null ? `你選 ${L[p]}，` : ''}${g?.ref ? '參考' : '正確'}答案是 ${L[q.a]}</b><div>${esc(q.e)}</div></div>
      <div class="row" style="justify-content:flex-end;margin-top:10px">
        ${tab === 'todo' ? `<button class="btn primary" data-action="quiz-fix-mark" data-id="${q.id}">✓ 訂正好了</button>`
          : `<button class="btn small ghost" data-action="quiz-fix-unmark" data-id="${q.id}">↩ 還沒懂，放回待訂正</button>
             <button class="btn small" data-action="quiz-fix-one" data-id="${q.id}">🔁 重做這題</button>`}</div></div></section>`;
  };
  const empty = tab === 'todo'
    ? `<section class="card flash-done"><div style="font-size:40px">${done.length ? '✅' : '🎉'}</div><h2>${done.length ? '全部訂正好了' : '沒有錯題'}</h2>
        <div class="sub">${done.length ? `接著重做這 ${done.length} 題，答對就會移出錯題本。` : '錯題本是空的，繼續保持！'}</div>
        ${done.length ? `<div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" data-action="quiz-fix-redo">🔁 重做 ${done.length} 題</button></div>` : ''}</section>`
    : '<section class="card flash-done"><div class="sub">還沒有訂正好的題目。先到「待訂正」看解析，按「✓ 訂正好了」。</div></section>';
  return `<div class="page-head"><div><button class="btn ghost small" data-action="quiz-fix-back">← 返回測驗</button>
      <h1>錯題訂正${quizUi.fixScope ? ` · ${esc(setTitle(quizUi.fixScope.gid, quizUi.fixScope.k))}` : ''}</h1><div class="sub">${esc(bankCfg().short)}${quizUi.fixScope ? ' · 只看這組' : ''} · 待訂正 ${todo.length} · 已訂正 ${done.length}</div></div></div>
    <section class="card quiz-fix-steps">
      <div><b>① 訂正</b><span>看正確答案和解析，懂了按「訂正好了」</span></div>
      <div><b>② 重做</b><span>訂正好的題目再做一次，答對就移出錯題本；又錯就回到待訂正</span></div>
      <div class="row wrap" style="margin-top:10px">
        <button class="btn primary" data-action="quiz-fix-redo" ${done.length ? '' : 'disabled'}>🔁 重做已訂正的 ${done.length} 題</button>
        <button class="btn ghost" data-action="quiz-fix-all-redo" ${todo.length + done.length ? '' : 'disabled'}>直接全部重做</button>
        ${quizUi.fixScope ? '<button class="btn ghost" data-action="quiz-fix">看整個題庫的錯題</button>' : ''}</div>
    </section>
    <div class="chips" style="margin:12px 0">
      <button type="button" class="${tab === 'todo' ? 'on' : ''}" data-action="quiz-fix-tab" data-id="todo">✏️ 待訂正 ${todo.length}</button>
      <button type="button" class="${tab === 'done' ? 'on' : ''}" data-action="quiz-fix-tab" data-id="done">✅ 已訂正 ${done.length}</button></div>
    ${list.length ? list.map(card).join('') : empty}
    ${list.length > 2 ? '<div class="row" style="justify-content:center;margin:10px 0"><button class="btn ghost" data-action="quiz-fix-back">← 返回測驗</button></div>' : ''}`;
}

function setFixed(id, v) {
  const all = { ...(store.prefs.quiz || {}) };
  const r = { ...(all[bankCfg().id] || {}) };
  const x = r[id];
  if (!isWrong(x)) return;
  const y = [x[0], x[1], 0, x[3] ?? null];
  if (v) y.push(1);
  r[id] = y;
  all[bankCfg().id] = r;
  savePrefs({ quiz: all });   // savePrefs 會觸發重畫
}

function openFix(scope = null) {
  Object.assign(quizUi, { mode: 'fix', from: null, queue: [], answers: [], fixScope: scope });
  const { todo, done } = fixLists();
  if (!todo.length && done.length) quizUi.fixTab = 'done';
  else if (todo.length) quizUi.fixTab = 'todo';
  ctx.render();
  window.scrollTo(0, 0);
}

// 題號格子：綠＝最近答對、紅＝最近答錯、空心＝沒做過；cur＝目前這題
function numGrid(ids, action, cur = -1, seq = false) {
  const r = rec();
  const exam = quizUi.mode === 'exam' && action === 'quiz-goto';
  const st = stars();
  return `<div class="quiz-grid">${ids.map((id, i) => {
    const q = qById(id), x = r[id];
    const cls = exam ? (quizUi.answers[i] != null ? 'on' : '') : x ? (x[2] ? 'ok' : 'bad') : '';
    return `<button class="${cls}${i === cur ? ' cur' : ''}${st.has(id) ? ' star' : ''}" data-action="${action}" data-i="${i}" title="${esc(groupOf(q.g)?.name || '')} 第 ${q.n} 題${st.has(id) ? ' ⭐' : ''}">${exam || seq ? i + 1 : q.n}</button>`;
  }).join('')}</div>`;
}
const gridLegend = exam => exam
  ? '<div class="sub quiz-legend"><i class="on"></i>已作答 <i></i>沒作答</div>'
  : '<div class="sub quiz-legend"><i class="ok"></i>答對 <i class="bad"></i>答錯 <i></i>沒做過 <span class="quiz-star-dot">★</span>打星</div>';

let picking = null; // { ids, title }：選題格子按下去要開始的那一組
function openPicker(gid) {
  const g = groupOf(gid);
  const ids = bank().questions.filter(q => q.g === g.id).map(q => q.id);
  picking = { ids, title: g.name, gid };
  const r = rec();
  const first = ids.findIndex(id => !r[id]);
  ctx.openSheet(`<h2>${esc(g.name)} · 從第幾題開始？</h2>
    ${gridLegend(false)}
    ${numGrid(ids, 'quiz-from', first)}
    <div class="actions">
      ${first > 0 ? `<button class="btn primary" data-action="quiz-from" data-i="${first}">▶ 從第一題沒做過的（第 ${qById(ids[first]).n} 題）</button>` : ''}
      <button class="btn ghost" data-action="close-sheet">取消</button></div>`);
}

// 錯題本照題庫順序排，編號 1…k（答對就會移出，所以每次剩下的都是還沒訂正的）
function openWrongPicker() {
  const r = rec();
  const ids = bank().questions.filter(q => isWrong(r[q.id])).map(q => q.id);
  if (!ids.length) return;
  picking = { ids, title: '錯題本' };
  ctx.openSheet(`<h2>錯題本 · 從第幾題開始？</h2>
    <div class="sub" style="margin-bottom:10px">共 ${ids.length} 題，照題庫順序排；答對的會移出錯題本。</div>
    ${numGrid(ids, 'quiz-from', -1, true)}
    <div class="actions"><button class="btn ghost" data-action="close-sheet">取消</button></div>`);
}

function openStarPicker() {
  const ids = starQs().map(q => q.id);
  if (!ids.length) return;
  picking = { ids, title: '星號題' };
  ctx.openSheet(`<h2>星號題 · 從第幾題開始？</h2>
    <div class="sub" style="margin-bottom:10px">共 ${ids.length} 題，照題庫順序排；題目右上角 ★ 再按一下就取消。</div>
    ${gridLegend(false)}
    ${numGrid(ids, 'quiz-from', -1, true)}
    <div class="actions"><button class="btn ghost" data-action="close-sheet">取消</button></div>`);
}

function openBanks() {
  const h = hiddenSet();
  const rows = BANKS.map(b => {
    const off = h.has(b.id);
    const n = banks[b.id] ? banks[b.id].questions.length : '';
    return `<div class="ev"><div class="main"><div class="title">${esc(b.short)}</div>
      <div class="meta">${n} 題 · ${off ? '已拿掉' : '顯示中'}</div></div>
      <button class="btn small ${off ? 'primary' : 'ghost'}" data-action="quiz-bank-toggle" data-id="${b.id}">${off ? '＋ 加回來' : '－ 拿掉'}</button></div>`;
  }).join('');
  ctx.openSheet(`<h2>管理題庫</h2>
    <div class="sub" style="margin-bottom:10px">拿掉的題庫只是不顯示，作答紀錄和錯題本都會保留，隨時可以加回來。至少要留一個。</div>
    ${rows}
    <div class="actions"><button class="btn ghost" data-action="close-sheet">完成</button></div>`);
}

function openJump() {
  const exam = quizUi.mode === 'exam';
  ctx.openSheet(`<h2>跳到第幾題？</h2>
    ${gridLegend(exam)}
    ${numGrid(quizUi.queue, 'quiz-goto', exam ? quizUi.idx : quizUi.queue.indexOf(curCard()?.dataset.qid))}
    <div class="actions"><button class="btn ghost" data-action="close-sheet">取消</button></div>`);
}

// ---------- 動作 ----------
function start(ids, title, mode = 'practice', idx = 0, from = quizUi.mode === 'fix' ? 'fix' : null, set = null) {
  if (!ids.length) { ctx.toast('沒有題目'); return; }
  Object.assign(quizUi, {
    mode, title, from, set, queue: ids, idx: Math.min(Math.max(0, idx), ids.length - 1), picks: {}, right: 0, wrong: 0,
    answers: mode === 'exam' ? ids.map(() => null) : [],
    startAt: Date.now(), endAt: mode === 'exam' ? Date.now() + bankCfg().mins * 60000 : 0,
  });
  ctx.render();
  window.scrollTo(0, 0);
  if (mode === 'practice' && idx % pageSize()) cardOf(ids[quizUi.idx])?.scrollIntoView({ block: 'start' });
}

const startSet = (gid, k, idx = 0) => start(setsOf(gid)[k].map(q => q.id), setTitle(gid, k), 'practice', idx, null, { gid, k });
// 題組裡的第 i 題（從 0 算）→ 開它所在的那一小組
function startAt(gid, i) {
  const sets = setsOf(gid);
  let k = 0;
  while (k < sets.length - 1 && i >= sets[k].length) i -= sets[k++].length;
  startSet(gid, k, i);
}

function pick(i, id) {
  if (quizUi.mode === 'exam') {
    if (!qById(quizUi.queue[quizUi.idx])?.o[i]) return;
    quizUi.answers[quizUi.idx] = i;
    ctx.render();
    return;
  }
  const q = qById(id);
  if (!q?.o[i] || quizUi.picks[id] != null) return;
  quizUi.picks[id] = i;
  const ok = i === q.a;
  if (ok) quizUi.right++; else quizUi.wrong++;
  record([{ id, ok, p: i }]);   // savePrefs 會觸發重畫
}

function submitExam(auto) {
  const blank = quizUi.answers.filter(x => x == null).length;
  if (!auto && blank && !confirm(`還有 ${blank} 題沒作答，確定交卷？`)) return;
  record(quizUi.queue.map((id, i) => ({ id, ok: quizUi.answers[i] === qById(id).a, p: quizUi.answers[i] })).filter((x, i) => quizUi.answers[i] != null || auto));
  quizUi.mode = 'result';
  ctx.render();
  window.scrollTo(0, 0);
  if (auto) ctx.toast('時間到，自動交卷');
}

export const quizActions = {
  'quiz-random': () => start(shuffle(bank().questions.map(q => q.id)), '隨機練習'),
  'quiz-new': () => { const r = rec(); start(shuffle(bank().questions.filter(q => !r[q.id]).map(q => q.id)), '沒做過的題目'); },
  'quiz-wrong': () => { const r = rec(); start(shuffle(bank().questions.filter(q => isWrong(r[q.id])).map(q => q.id)), '錯題本'); },
  'quiz-exam': () => start(shuffle(examQs().map(q => q.id)).slice(0, bankCfg().exam), '模擬考', 'exam'),
  'quiz-bank': el => {
    quizUi.bank = el.dataset.id;
    try { localStorage.setItem(BANK_KEY, quizUi.bank); } catch {}
    ctx.render();
  },
  'quiz-group': el => startAt(el.dataset.id, +el.dataset.start || 0),
  'quiz-set': el => startSet(el.dataset.id, +el.dataset.k, +el.dataset.start || 0),
  'quiz-toggle': el => { quizUi.openG[openKey(el.dataset.id)] = !el.dataset.open; ctx.render(); },
  'quiz-read': el => {
    Object.assign(quizUi, { mode: 'read', from: null, set: { gid: el.dataset.id, k: +el.dataset.k }, reveal: new Set() });
    ctx.render();
    window.scrollTo(0, 0);
  },
  'quiz-reveal': el => { const id = el.dataset.id; if (!quizUi.reveal.delete(id)) quizUi.reveal.add(id); ctx.render(); },
  'quiz-reveal-all': el => {
    quizUi.reveal = new Set(el.dataset.on ? setsOf(quizUi.set.gid)[quizUi.set.k].map(q => q.id) : []);
    ctx.render();
  },
  'quiz-banks': openBanks,
  'quiz-bank-toggle': el => {
    const h = hiddenSet(), id = el.dataset.id;
    if (h.has(id)) h.delete(id);
    else {
      if (BANKS.length - h.size <= 1) { ctx.toast('至少要留一個題庫'); return; }
      h.add(id);
    }
    savePrefs({ quizHidden: [...h] });
    if (h.has(quizUi.bank)) { quizUi.bank = shownBanks()[0].id; try { localStorage.setItem(BANK_KEY, quizUi.bank); } catch {} }
    openBanks();
    ctx.render();
  },
  'quiz-pickq': el => openPicker(el.dataset.id),
  'quiz-from': el => {
    ctx.closeSheet();
    if (picking?.gid) startAt(picking.gid, +el.dataset.i);
    else if (picking) start(picking.ids, picking.title, 'practice', +el.dataset.i);
  },
  'quiz-wrong-pick': openWrongPicker,
  'quiz-star': el => toggleStar(el.dataset.id),
  'quiz-starred': () => start(starQs().map(q => q.id), '星號題'),
  'quiz-star-pick': openStarPicker,
  'quiz-fix': () => openFix(null),
  'quiz-fix-set': el => openFix({ gid: el.dataset.id, k: +el.dataset.k }),
  'quiz-fix-all-redo': () => { const { todo, done } = fixLists(); start(shuffle([...todo, ...done].map(q => q.id)), '錯題全部重做'); },
  'quiz-fix-back': () => { quizUi.mode = null; quizUi.from = null; ctx.render(); window.scrollTo(0, 0); },
  'quiz-fix-tab': el => { quizUi.fixTab = el.dataset.id; ctx.render(); },
  'quiz-fix-mark': el => { setFixed(el.dataset.id, true); ctx.toast('訂正好了 ✓ 移到「已訂正」等重做'); },
  'quiz-fix-unmark': el => setFixed(el.dataset.id, false),
  'quiz-fix-redo': () => start(fixLists().done.map(q => q.id), '重做訂正過的題目'),
  'quiz-fix-one': el => start([el.dataset.id], '重做這題'),
  'quiz-jump': openJump,
  'quiz-goto': el => {
    ctx.closeSheet();
    quizUi.idx = +el.dataset.i;
    ctx.render();
    if (quizUi.mode === 'practice') cardOf(quizUi.queue[quizUi.idx])?.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  },
  'quiz-pick': el => pick(+el.dataset.i, el.dataset.id),
  'quiz-page': el => { quizUi.idx = +el.dataset.i; ctx.render(); window.scrollTo(0, 0); },
  'quiz-finish': () => { quizUi.mode = 'result'; ctx.render(); window.scrollTo(0, 0); },
  'quiz-step': el => {
    quizUi.idx = Math.min(quizUi.queue.length - 1, Math.max(0, quizUi.idx + +el.dataset.dir));
    ctx.render();
  },
  'quiz-submit': () => submitExam(false),
  'quiz-exit': () => {
    if (quizUi.mode === 'exam' && !confirm('放棄這次模擬考？作答不會記錄。')) return;
    if (quizUi.mode === 'practice' && (quizUi.right + quizUi.wrong) > 0) { quizUi.mode = 'result'; quizUi.answers = []; ctx.render(); window.scrollTo(0, 0); return; }
    if (quizUi.from === 'fix') { openFix(quizUi.fixScope); return; }
    quizUi.mode = null;
    ctx.render();
    window.scrollTo(0, 0);
  },
  'quiz-reset': () => {
    if (!confirm('清除這個題庫的所有作答紀錄（含錯題本）？')) return;
    const all = { ...(store.prefs.quiz || {}) };
    delete all[bankCfg().id];
    savePrefs({ quiz: all });
    ctx.toast('已清除');
  },
};

// 模擬考倒數（app.js 每秒呼叫）
export function quizTick() {
  if (location.hash !== '#quiz' || quizUi.mode !== 'exam') return;
  if (Date.now() >= quizUi.endAt) { submitExam(true); return; }
  const el = document.getElementById('quiz-clock');
  if (el) el.textContent = clock();
}

export function quizKey(ev) {
  if (location.hash !== '#quiz' || !(quizUi.mode === 'practice' || quizUi.mode === 'exam')) return false;
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return false;
  const k = ev.key.toUpperCase();
  const i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : L.indexOf(k);
  if (k.length === 1 && i >= 0) { pick(i, curCard()?.dataset.qid); return true; }
  if (quizUi.mode === 'practice' && (ev.key === 'Enter' || ev.key === 'ArrowRight' || ev.key === ' ')) { nextCard(); return true; }
  if (quizUi.mode === 'exam' && ev.key === 'ArrowRight') { quizActions['quiz-step']({ dataset: { dir: 1 } }); return true; }
  if (quizUi.mode === 'exam' && ev.key === 'ArrowLeft') { quizActions['quiz-step']({ dataset: { dir: -1 } }); return true; }
  return false;
}
