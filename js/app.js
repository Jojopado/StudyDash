import {
  store, subscribe, initStore, newId, saveEvent, deleteEvent, saveTodo, deleteTodo, savePrefs,
  saveCourse, deleteCourse, saveSession, deleteSession,
  exportData, importData, mergeData, login, signup, logout, resetPassword, tabOn,
} from './store.js';
import { TYPES, TOPIC_COLORS, BG_PRESETS, isLight, today, addDays, ymd, esc } from './util.js';
import {
  ui, renderHome, renderCalendar, renderTodo, renderStudy, renderSettings, shiftMonth, tickTimerView, tickWorkView, subjectInfo, logText, focusHtml,
} from './views.js';
import { parseSlots, fmtSlots, PERIODS } from './courses.js';
import * as T from './timer.js';
import { renderMoney, initMoney, moneyActions, moneyForms } from './money.js';
import { renderCards, initCards, cardActions, cardForms, cardsKey } from './cards.js';
import { renderMemo, initMemo, memoActions, memoForms, memoKey } from './memo.js';
import { renderDocs, initDocs, docActions, docForms } from './docs.js';
import { renderQuiz, initQuiz, quizActions, quizKey, quizTick } from './quiz.js';
import { renderProgress, initProgress, progressActions, progressForms } from './progress.js';
import { renderFit, initFit, fitActions, fitForms } from './fit.js';
import { renderGoals, initGoals, goalsActions, goalsForms } from './goals.js';
import { renderRemind, initRemind, remindActions, remindForms } from './remind.js';
import { renderTrip, initTrip } from './trip.js';
import { renderRussian, initRussian, russianActions } from './russian.js';
import { renderEnglish, initEnglish, englishActions, englishKey, englishTick } from './english.js';
import { renderScript, initScript, scriptActions } from './script.js';
import { renderSpringboard } from './springboard.js';
import { isDragging } from './drag.js';

const $ = sel => document.querySelector(sel);
const view = $('#view');
const fab = $('#fab');
const backdrop = $('#sheet-backdrop');
const sheet = $('#sheet');
const focusEl = $('#focus');
const dockEl = $('#dock');

const ROUTES = {
  home: renderHome, calendar: renderCalendar, todo: renderTodo, study: renderStudy, cards: renderCards, money: renderMoney, memo: renderMemo, docs: renderDocs, quiz: renderQuiz, progress: renderProgress, fit: renderFit,
  goals: renderGoals, remind: renderRemind, russian: renderRussian, english: renderEnglish, script: renderScript, trip: renderTrip, settings: renderSettings, apps: renderSpringboard,
};
// 手機底部放不下的，收在「更多」裡（電腦版側邊欄全部列出）
const MORE = ['goals', 'memo', 'progress', 'docs', 'quiz', 'english', 'russian', 'script', 'remind', 'fit', 'trip', 'settings'];
const NO_FAB = ['apps', 'trip', 'settings', 'goals', 'remind', 'money', 'cards', 'memo', 'docs', 'quiz', 'progress', 'fit', 'russian', 'english', 'script'];
// 手機像 iPhone 主畫面：沒指定分頁時先到 #apps，每個分頁是一個 App
const isPhone = () => !matchMedia('(min-width: 900px)').matches;
const route = () => (location.hash.slice(1) in ROUTES ? location.hash.slice(1) : isPhone() ? 'apps' : 'home');

// ---------- 畫面 ----------
function applyBg() {
  const bg = store.prefs.bg || BG_PRESETS[0];
  const root = document.documentElement;
  root.style.setProperty('--bg', bg);
  root.classList.toggle('light', isLight(bg));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', bg);
}

// 把設定裡關掉的分頁從側邊欄藏起來（手機主畫面、「更多」都從側邊欄讀，所以一起消失）
function applyTabs() {
  let head = null, any = false;
  const close = () => { if (head) head.classList.toggle('tab-off', !any); };
  for (const el of document.querySelectorAll('#nav > a, #nav > .nav-group')) {
    if (el.classList.contains('nav-group')) { close(); head = el; any = false; continue; }
    const t = el.dataset.tab;
    if (t === 'more' || t === 'settings') continue;
    const on = t === 'home' || tabOn(t);
    el.classList.toggle('tab-off', !on);
    if (on) any = true;
  }
  close();
}

let renderLater = false;
function render() {
  // 拖曳中先不重畫（不然拖著的那列會被換掉），放開後再畫
  if (isDragging()) { renderLater = true; return; }
  applyBg();
  applyTabs();
  const r = route();
  // 重畫時保留正在輸入的欄位（例如另一台裝置同步進來時）
  const active = document.activeElement;
  let keep = null;
  if (active && view.contains(active) && active.name) {
    const form = active.closest('form');
    keep = { form: form?.dataset.form, id: form?.dataset.id, name: active.name, value: active.value };
  }

  const appTop = isPhone() && r !== 'apps' ? '<a href="#apps" class="app-top">‹ 主畫面</a>' : '';
  view.innerHTML = r === 'apps' ? ROUTES.apps(store) : appTop + (store.ready ? ROUTES[r](store) : '<div class="sub">載入中…</div>');
  document.body.classList.toggle('on-sb', r === 'apps');
  // Dock 放在 #view 外面，打開／關 App 的縮放動畫才不會帶著它跑
  const d = view.querySelector('.sb-dock');
  dockEl.replaceChildren(...(d ? [d] : []));
  if (lastRoute !== r) playOpen(lastRoute, r);
  lastRoute = r;
  renderFocus();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.tab === r || (a.dataset.tab === 'more' && MORE.includes(r))));
  fab.hidden = NO_FAB.includes(r);

  if (keep) {
    const sel = `form[data-form="${keep.form}"]${keep.id ? `[data-id="${keep.id}"]` : ''} [name="${keep.name}"]`;
    const el = keep.form ? view.querySelector(sel) : null;
    if (el) { el.value = keep.value; el.focus(); }
  }
}

// 打開 App：從圖示的位置放大；回主畫面：主畫面從稍大縮回來
let lastRoute = '';
let openFrom = null; // 點到的圖示中心 {x, y}
function playOpen(from, to) {
  if (!isPhone() || !from) return;
  const cls = to === 'apps' ? 'sb-return' : from === 'apps' ? 'app-open' : '';
  if (!cls) return;
  view.style.transformOrigin = openFrom && cls === 'app-open' ? `${openFrom.x}px ${openFrom.y + window.scrollY}px` : '50% 30%';
  openFrom = null;
  view.classList.remove('app-open', 'sb-return');
  void view.offsetWidth;
  view.classList.add(cls);
}
view.addEventListener('animationend', () => view.classList.remove('app-open', 'sb-return'));
document.addEventListener('click', ev => {
  const a = ev.target.closest('.sb-app');
  if (!a) return;
  const r = a.querySelector('.sb-ico').getBoundingClientRect();
  openFrom = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}, true);
// 從螢幕左邊緣往右滑＝回主畫面（iPhone 加到主畫面後沒有瀏覽器的返回手勢）
let edge = null;
document.addEventListener('touchstart', ev => {
  const t = ev.touches[0];
  edge = isPhone() && route() !== 'apps' && t.clientX < 24 && backdrop.hidden ? { x: t.clientX, y: t.clientY } : null;
}, { passive: true });
document.addEventListener('touchend', ev => {
  if (!edge) return;
  const t = ev.changedTouches[0];
  if (t.clientX - edge.x > 80 && Math.abs(t.clientY - edge.y) < 60) location.hash = '#apps';
  edge = null;
}, { passive: true });

// 讀書計時的全螢幕／縮小後的浮動小條：只有開始、停止、換科目、縮放時才重畫
let focusKey = '';
function renderFocus(force = false) {
  const key = store.ready ? `${T.timer.running}|${T.timer.subject}|${ui.focusMini}|${T.timer.remindMin}|${subjectInfo(T.timer.subject).name}` : '';
  if (key === focusKey && !force) return;
  focusKey = key;
  focusEl.innerHTML = store.ready ? focusHtml(store) : '';
  focusEl.hidden = !focusEl.innerHTML;
  document.body.classList.toggle('focusing', T.timer.running && !ui.focusMini);
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, Math.max(2200, msg.length * 110));
}

// ---------- 底部面板 ----------
let sheetCtx = null;

function openSheet(html, ctx) {
  sheetCtx = ctx;
  sheet.innerHTML = html;
  backdrop.hidden = false;
}
function closeSheet() { backdrop.hidden = true; sheet.innerHTML = ''; sheetCtx = null; }

const lastType = () => { try { return localStorage.getItem('studydash.lastType') || 'report'; } catch { return 'report'; } };

function typeChips(cur) {
  return Object.entries(TYPES).map(([k, t]) =>
    `<button type="button" data-action="pick-type" data-type="${k}" class="${k === cur ? 'on' : ''}" style="${k === cur ? `background:${t.color};border-color:${t.color}` : ''}">${t.label}</button>`).join('');
}

// 行程／待辦屬於哪一門課（沒有課程就不顯示這欄）
function courseChips(cur) {
  const b = (id, label, color) => {
    const on = (cur || '') === id;
    return `<button type="button" data-action="pick-course" data-course="${id}" class="${on ? 'on' : ''}" style="${on && color ? `background:${color};border-color:${color}` : ''}">${esc(label)}</button>`;
  };
  return b('', '不分課程', '#94a3b8') + store.state.courses.map(c => b(c.id, c.name, c.color)).join('');
}
const courseField = cur => (store.state.courses.length
  ? `<div class="field"><span>課程</span><div class="chips" id="course-chips">${courseChips(cur)}</div></div>` : '');

function openEventSheet(ev) {
  const isNew = !ev.id;
  const e = { id: newId(), title: '', type: lastType(), date: today(), time: '', note: '', done: false, courseId: '', createdAt: Date.now(), ...ev };
  openSheet(`<h2>${isNew ? '新增行程' : '編輯行程'}</h2>
    <form data-form="event">
      <label class="field"><span>標題</span><input type="text" name="title" value="${esc(e.title)}" placeholder="例如：DSP 期中考" required autocomplete="off"></label>
      <div class="field"><span>類型</span><div class="chips" id="type-chips">${typeChips(e.type)}</div></div>
      ${courseField(e.courseId)}
      <div class="row">
        <label class="field" style="flex:1"><span>日期</span><input type="date" name="date" value="${e.date}" required></label>
        <label class="field" style="flex:1"><span>時間（可不填）</span><input type="time" name="time" value="${e.time || ''}"></label>
      </div>
      <label class="field"><span>備註</span><textarea name="note" placeholder="範圍、地點、要準備的東西…">${esc(e.note)}</textarea></label>
      <label class="row"><input type="checkbox" name="done" ${e.done ? 'checked' : ''}> 已完成</label>
      <div class="actions">
        ${isNew ? '' : '<button type="button" class="btn danger" data-action="delete-event">刪除</button>'}
        <span class="spacer"></span>
        <button type="button" class="btn" data-action="close-sheet">取消</button>
        <button type="submit" class="btn primary">儲存</button>
      </div>
    </form>`, { kind: 'event', data: e });
  if (isNew) sheet.querySelector('[name=title]').focus();
}

function stepsHtml(steps) {
  return steps.map(z => z.sec
    ? `<div class="step sec"><span>${esc(z.text)}</span><span class="spacer"></span>
    <button type="button" class="del" data-action="sheet-step-del" data-step="${z.id}" aria-label="刪除">✕</button></div>`
    : `<div class="step ${z.done ? 'done' : ''}">
    <button type="button" class="check small ${z.done ? 'on' : ''}" data-action="sheet-step-toggle" data-step="${z.id}">${z.done ? '✓' : ''}</button>
    <span class="st-txt">${esc(z.text)}${z.hint ? `<small class="step-hint">${esc(z.hint)}</small>` : ''}</span><span class="spacer"></span>
    <button type="button" class="del" data-action="sheet-step-del" data-step="${z.id}" aria-label="刪除">✕</button></div>`).join('');
}

function openTodoSheet(td) {
  const isNew = !td.id;
  const x = { id: newId(), title: '', type: 'homework', due: '', note: '', done: false, courseId: '', steps: [], createdAt: Date.now(), ...td };
  x.steps = [...(x.steps || [])];
  openSheet(`<h2>${isNew ? '新增待辦' : '編輯待辦'}</h2>
    <form data-form="todo">
      <label class="field"><span>要做什麼</span><input type="text" name="title" value="${esc(x.title)}" placeholder="例如：DSP 第 3 章習題" required autocomplete="off"></label>
      <div class="field"><span>類型</span><div class="chips" id="type-chips">${typeChips(x.type)}</div></div>
      ${courseField(x.courseId)}
      <label class="field"><span>期限（可不填）</span><input type="date" name="due" value="${x.due || ''}"></label>
      <div class="field"><span>小步驟（可不填，例如：讀題 → 寫程式 → 寫報告；# 開頭會變成分段標題）</span>
        <div id="steps">${stepsHtml(x.steps)}</div>
        <div class="add-goal"><input type="text" id="step-input" placeholder="新增一個步驟，按 Enter 加入（# 第一段 = 分段）" autocomplete="off">
          <button type="button" class="btn" data-action="sheet-step-add">加入</button></div>
      </div>
      <label class="field"><span>預計時間（分鐘，可不填；讀書類直接打勾會用這個算讀書時數）</span><input type="text" inputmode="numeric" name="estMin" value="${x.estMin || ''}" autocomplete="off"></label>
      <label class="field"><span>已花費（分鐘${x.workingSince ? '，不含正在計時的這段' : ''}）</span><input type="text" inputmode="numeric" name="spentMin" value="${Math.round((x.spentMs || 0) / 60000)}" autocomplete="off"></label>
      <label class="field"><span>備註</span><textarea name="note" placeholder="繳交方式、頁數、連結…">${esc(x.note)}</textarea></label>
      <label class="row"><input type="checkbox" name="done" ${x.done ? 'checked' : ''}> 已完成</label>
      <div class="actions">
        ${isNew ? '' : '<button type="button" class="btn danger" data-action="delete-todo">刪除</button>'}
        <span class="spacer"></span>
        <button type="button" class="btn" data-action="close-sheet">取消</button>
        <button type="submit" class="btn primary">儲存</button>
      </div>
    </form>`, { kind: 'todo', data: x });
  if (isNew) sheet.querySelector('[name=title]').focus();
}

function addSheetStep() {
  const input = sheet.querySelector('#step-input');
  const text = input?.value.trim();
  if (!text) return;
  // # 開頭 = 分段標題
  sheetCtx.data.steps.push(text.startsWith('#')
    ? { id: newId(), text: text.replace(/^#+\s*/, ''), sec: true }
    : { id: newId(), text, done: false });
  sheet.querySelector('#steps').innerHTML = stepsHtml(sheetCtx.data.steps);
  input.value = '';
  input.focus();
}

function colorChips(cur) {
  return TOPIC_COLORS.map(c => `<button type="button" data-action="pick-color" data-color="${c}" class="${c === cur ? 'on' : ''}" style="background:${c}" aria-label="${c}"></button>`).join('');
}

function openCourseSheet(cs) {
  const isNew = !cs.id;
  const c = { id: newId(), name: '', color: TOPIC_COLORS[store.state.courses.length % TOPIC_COLORS.length], teacher: '', room: '', slots: [], start: '', end: '', createdAt: Date.now(), ...cs };
  openSheet(`<h2>${isNew ? '新增課程' : '編輯課程'}</h2>
    <form data-form="course">
      <label class="field"><span>課名</span><input type="text" name="name" value="${esc(c.name)}" placeholder="例如：機器學習" required autocomplete="off"></label>
      <div class="field"><span>顏色</span><div class="colors" id="color-chips">${colorChips(c.color)}</div></div>
      <label class="field"><span>上課時間（星期＋節次，例如：二5-6, 四2-4）</span><input type="text" name="slots" value="${esc(fmtSlots(c.slots))}" placeholder="四5-7" autocomplete="off"></label>
      <details class="sub period-help"><summary>節次對照時間</summary><div class="period-grid">${
        Object.entries(PERIODS).map(([n, [a, b]]) => `<span><b>${n}</b> ${a}–${b}</span>`).join('')}</div></details>
      <div class="row">
        <label class="field" style="flex:1"><span>教室</span><input type="text" name="room" value="${esc(c.room)}" autocomplete="off"></label>
        <label class="field" style="flex:1"><span>老師</span><input type="text" name="teacher" value="${esc(c.teacher)}" autocomplete="off"></label>
      </div>
      <div class="row">
        <label class="field" style="flex:1"><span>開學（可不填）</span><input type="date" name="start" value="${c.start || ''}"></label>
        <label class="field" style="flex:1"><span>結束（可不填）</span><input type="date" name="end" value="${c.end || ''}"></label>
      </div>
      <div class="actions">
        ${isNew ? '' : '<button type="button" class="btn danger" data-action="delete-course">刪除</button>'}
        <span class="spacer"></span>
        <button type="button" class="btn" data-action="close-sheet">取消</button>
        <button type="submit" class="btn primary">儲存</button>
      </div>
    </form>`, { kind: 'course', data: c });
  if (isNew) sheet.querySelector('[name=name]').focus();
}

const subjOpts = cur => [['', '自由讀書'], ...(store.prefs.studyTags || []).map(g => [`g:${g.id}`, `🏷️ ${g.name}`]), ...store.state.courses.map(c => [`c:${c.id}`, c.name])]
  .map(([v, l]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`).join('');

function openSessionSheet() {
  openSheet(`<h2>補記錄讀書時間</h2>
    <form data-form="session">
      <label class="field"><span>科目／標籤</span><select name="subject">${subjOpts(T.timer.subject)}</select></label>
      <label class="field"><span>讀了什麼內容（可不填）</span><input type="text" name="note" maxlength="60" autocomplete="off" placeholder="例如：DSP 8.3 DFT、LeetCode 兩題"></label>
      <div class="row">
        <label class="field" style="flex:1"><span>日期</span><input type="date" name="date" value="${today()}" required></label>
        <label class="field" style="flex:1"><span>分鐘</span><input type="text" inputmode="numeric" name="minutes" value="30" required></label>
      </div>
      <div class="actions"><span class="spacer"></span>
        <button type="button" class="btn" data-action="close-sheet">取消</button>
        <button type="submit" class="btn primary">儲存</button></div>
    </form>`, { kind: 'session' });
}

// 「今天讀了什麼」的一行（可能是好幾段合起來）：改內容／科目；只有一段時也能改分鐘
function openLogSheet(ids) {
  const list = ids.map(id => store.state.sessions.find(x => x.id === id)).filter(Boolean);
  if (!list.length) return;
  const x = list[0];
  const todo = x.todoId && findTodo(x.todoId);
  const total = list.reduce((n, y) => n + (y.minutes || 0), 0);
  openSheet(`<h2>讀了什麼</h2>
    <form data-form="log">
      <label class="field"><span>內容</span><input type="text" name="note" maxlength="60" autocomplete="off" value="${esc(x.note || (todo ? todo.title : ''))}" placeholder="例如：DSP 8.3 DFT、LeetCode 兩題"></label>
      <label class="field"><span>科目／標籤</span><select name="subject">${subjOpts(x.subject || '')}</select></label>
      ${list.length === 1 ? `<label class="field"><span>分鐘</span><input type="text" inputmode="numeric" name="minutes" value="${x.minutes}"></label>`
        : `<div class="sub" style="margin-bottom:8px">這行是 ${list.length} 段合起來的，共 ${total} 分（${list.map(y => y.minutes).join(' + ')}），會一起改。</div>`}
      <div class="actions">
        <button type="button" class="btn danger" data-action="delete-log">刪除${list.length > 1 ? `這 ${list.length} 段` : ''}</button>
        <span class="spacer"></span>
        <button type="button" class="btn" data-action="close-sheet">取消</button>
        <button type="submit" class="btn primary">儲存</button></div>
    </form>`, { kind: 'log', data: ids });
  sheet.querySelector('[name=note]').focus();
}

// ---------- 讀書標籤 ----------
const tags = () => store.prefs.studyTags || [];
function tagRows() {
  return tags().map(g => `<div class="goal">
      <button type="button" class="tag-dot" data-action="tag-color" data-id="${g.id}" style="background:${esc(g.color)}" title="換顏色"></button>
      <div class="text" data-action="tag-rename" data-id="${g.id}" title="點一下改名字">${esc(g.name)}</div>
      <button type="button" class="del" data-action="tag-del" data-id="${g.id}" aria-label="刪除">✕</button></div>`).join('')
    || '<div class="empty">還沒有標籤</div>';
}
function openTagSheet() {
  openSheet(`<h2>🏷️ 讀書科目</h2>
    <div class="sub" style="margin-bottom:8px">每個標籤會變成讀書頁的一列科目，點一下就開始計時（課程會自動列出來，不用另外加）。點名字改名、點色點換顏色。</div>
    <div id="tag-list">${tagRows()}</div>
    <form class="add-goal" data-form="tag"><input type="text" name="name" placeholder="新標籤，例如：Meeting、論文、面試" autocomplete="off">
      <button class="btn primary" type="submit">加入</button></form>
    <div class="sub" style="margin-top:8px">刪掉標籤不會刪掉讀書紀錄，只是那些紀錄會變成「自由讀書」。</div>
    <div class="actions"><span class="spacer"></span><button type="button" class="btn" data-action="close-sheet">完成</button></div>`, { kind: 'tags' });
  sheet.querySelector('[name=name]').focus();
}
function saveTags(list) {
  savePrefs({ studyTags: list });
  const el = sheet.querySelector('#tag-list');
  if (el) el.innerHTML = tagRows();
}

// ---------- 手機的「更多」 ----------
function openMoreSheet() {
  // 跟電腦版側邊欄同樣的分類
  const groups = [...document.querySelectorAll('#nav > a:not(.nav-more):not(.tab-off), #nav > .nav-group')]
    .reduce((acc, el) => {
      if (el.classList.contains('nav-group')) acc.push({ name: el.textContent, items: [] });
      else if (el.dataset.tab === 'home') return acc;
      else (el.dataset.tab === 'settings' ? acc.tail : acc[acc.length - 1].items).push(el);
      return acc;
    }, Object.assign([], { tail: [] }));
  const tile = (a) => `<a class="more-tile${a.dataset.tab === route() ? ' active' : ''}" href="${a.getAttribute('href')}">${a.innerHTML}</a>`;
  openSheet(`<h2>更多</h2>
    ${groups.filter(g => g.items.length).map((g) => `<div class="more-group">${g.name}</div><div class="more-grid">${g.items.map(tile).join('')}</div>`).join('')}
    <div class="more-grid more-tail">${groups.tail.map(tile).join('')}</div>`, { kind: 'more' });
}

// ---------- 待辦計時 ----------
// 讀書／作業／報告／考試／自學做的時間也算進讀書時數（課程有標就算那門課）
const STUDY_TYPES = ['read', 'exam', 'report', 'homework', 'study'];

// 記一筆讀書紀錄，回傳 id
function todoSession(x, minutes) {
  const ss = { id: newId(), date: today(), minutes, subject: x.courseId ? `c:${x.courseId}` : '', todoId: x.id, createdAt: Date.now() };
  saveSession(ss);
  return ss.id;
}

// 停止計時：把這段時間加進 spentMs，patch 可以順便改其他欄位（例如 done）
function stopWork(x, patch = {}) {
  const ms = x.workingSince ? Math.max(0, Date.now() - x.workingSince) : 0;
  const minutes = Math.floor(ms / 60000);
  if (minutes >= 1 && STUDY_TYPES.includes(x.type)) todoSession(x, minutes);
  saveTodo({ ...x, spentMs: (x.spentMs || 0) + ms, workingSince: 0, ...patch });
  return minutes;
}

// 打勾／取消打勾，回傳要顯示的提示（沒有就空字串）
// 讀書類沒計時過就直接打勾：用「預計時間」算進讀書時數；取消打勾再扣回來
function setDone(x, done) {
  if (done && x.workingSince) {
    const m = stopWork(x, { done: true });
    return `完成！這件總共花了 ${fmtSpent((x.spentMs || 0) + m * 60000)}`;
  }
  if (done && !x.done && STUDY_TYPES.includes(x.type) && !x.spentMs && x.estMin > 0) {
    const creditId = todoSession(x, x.estMin);
    saveTodo({ ...x, done: true, workingSince: 0, spentMs: x.estMin * 60000, creditId, creditMin: x.estMin });
    return `完成！讀書時數 +${fmtSpent(x.estMin * 60000)}`;
  }
  if (!done && x.done && x.creditId) {
    deleteSession(x.creditId);
    saveTodo({ ...x, done: false, spentMs: Math.max(0, (x.spentMs || 0) - (x.creditMin || 0) * 60000), creditId: '', creditMin: 0 });
    return '取消完成，讀書時數扣回來了';
  }
  saveTodo({ ...x, done, workingSince: 0 });
  return '';
}

// 一次只做一件：開始新的會先暫停其他正在計時的
function startWork(x) {
  for (const o of store.state.todos) if (o.workingSince && o.id !== x.id) stopWork(o);
  saveTodo({ ...x, workingSince: Date.now() });
  toast(`開始做：${x.title}`);
}

// ---------- 讀書碼表 ----------
// 停止時記成讀書紀錄；跨過半夜的拆成兩天各一筆
function recordSeg(seg) {
  let total = 0;
  for (let from = seg.startAt; from < seg.endAt;) {
    const mid = new Date(from); mid.setHours(24, 0, 0, 0);
    const to = Math.min(seg.endAt, mid.getTime());
    const minutes = Math.round((to - from) / 60000);
    if (minutes >= 1) {
      saveSession({ id: newId(), date: ymd(new Date(from)), minutes, subject: seg.subject, note: seg.note, startAt: from, endAt: to, createdAt: to });
      total += minutes;
    }
    from = to;
  }
  return total;
}
function stopStudy() {
  const seg = T.stop();
  if (!seg) return;
  const m = recordSeg(seg);
  toast(m ? `記錄了 ${m} 分鐘・${subjectInfo(seg.subject).name}` : '不到 1 分鐘，沒有記錄');
}
function startStudy(subject) {
  if (T.timer.running) {
    if (T.timer.subject === subject) { stopStudy(); render(); return; }
    stopStudy();   // 換科目：上一科先記起來
  }
  ui.focusMini = false;
  T.start(subject);
  render();
}

function timerTick() {
  const m = T.check();
  if (m) toast(`已經讀 ${m} 分鐘了，站起來動一動、喝口水 💧`);
  if (T.timer.running) tickTimerView(store);
  tickWorkView();
}
setInterval(timerTick, 1000);
setInterval(quizTick, 1000);
setInterval(englishTick, 1000);

const fmtSpent = ms => { const m = Math.floor(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)} 小時 ${m % 60} 分` : `${m} 分`; };

// ---------- 點擊 ----------
const findEvent = id => store.state.events.find(e => e.id === id);
const findTodo = id => store.state.todos.find(t => t.id === id);
const findCourse = id => store.state.courses.find(c => c.id === id);

const actions = {
  'edit-event': el => { const e = findEvent(el.dataset.id); if (e) openEventSheet(e); },
  'toggle-event': el => { const e = findEvent(el.dataset.id); if (e) saveEvent({ ...e, done: !e.done }); },
  'new-event': el => openEventSheet({ date: el.dataset.date || today() }),
  'pick-day': el => {
    if (ui.selDay === el.dataset.date) { openEventSheet({ date: el.dataset.date }); return; } // 再點一次＝新增
    ui.selDay = el.dataset.date;
    render();
  },
  'cal-mode': el => { ui.calMode = el.dataset.mode; render(); },
  'cal-nav': el => { shiftMonth(+el.dataset.dir); render(); },
  'week-nav': el => {
    ui.selDay = addDays(ui.selDay, 7 * el.dataset.dir);
    ui.month = ui.selDay.slice(0, 8) + '01';
    render();
  },
  'cal-today': () => { ui.selDay = today(); ui.month = today().slice(0, 8) + '01'; render(); },

  'edit-todo': el => { const x = findTodo(el.dataset.id); if (x) openTodoSheet(x); },
  'toggle-todo': el => {
    const x = findTodo(el.dataset.id); if (!x) return;
    const msg = setDone(x, !x.done);
    if (msg) toast(msg);
  },
  'todo-start': el => { const x = findTodo(el.dataset.id); if (x) startWork(x); },
  'todo-pause': el => {
    const x = findTodo(el.dataset.id); if (!x?.workingSince) return;
    const m = stopWork(x);
    toast(`暫停，這次做了 ${m} 分鐘`);
  },
  'toggle-step': el => {
    const x = findTodo(el.dataset.id); if (!x) return;
    const steps = (x.steps || []).map(z => z.id === el.dataset.step ? { ...z, done: !z.done } : z);
    // 步驟全部打勾就順便把待辦完成（分段標題不算）
    const real = steps.filter(z => !z.sec);
    const all = real.length && real.every(z => z.done);
    if (all && !x.done) { toast(setDone({ ...x, steps }, true) || '全部步驟完成，待辦打勾了 🎉'); return; }
    saveTodo({ ...x, steps });
    // 剛好做完一整段 → 提醒休息
    const i = steps.findIndex(z => z.id === el.dataset.step);
    if (!steps[i]?.done) return;
    let s = i; while (s >= 0 && !steps[s].sec) s--;
    if (s < 0) return;
    let e = s + 1; while (e < steps.length && !steps[e].sec) e++;
    if (steps.slice(s + 1, e).every(z => z.done)) toast(`「${steps[s].text}」完成 🎉 休息一下再繼續`);
  },
  'new-todo': el => openTodoSheet({ due: el.dataset.date || '' }),
  'todo-filter': el => { ui.todoFilter = el.dataset.key; render(); },
  'todo-course': el => { ui.todoCourse = el.dataset.key; render(); },
  'todo-show-done': () => { ui.showDoneTodos = !ui.showDoneTodos; render(); },
  'todo-sort-due': () => {
    if (!confirm('清掉拖曳的順序，改回照期限排序？')) return;
    for (const x of store.state.todos) if (x.order != null) { const { order, ...rest } = x; saveTodo(rest); }
    toast('已改回照期限排序');
  },
  'todo-sel-start': el => { ui.todoSel = new Set(el.dataset.id ? [el.dataset.id] : []); render(); },
  'todo-sel-exit': () => { ui.todoSel = null; render(); },
  'todo-pick': el => {
    const sel = ui.todoSel, id = el.dataset.id;
    if (sel.has(id)) sel.delete(id); else sel.add(id);
    render();
  },
  // 全選／全不選：只算目前篩選看得到的
  'todo-sel-all': () => {
    const ids = [...document.querySelectorAll('[data-action="todo-pick"]')].map(e => e.dataset.id);
    const allOn = ids.every(id => ui.todoSel.has(id));
    for (const id of ids) allOn ? ui.todoSel.delete(id) : ui.todoSel.add(id);
    render();
  },
  'todo-sel-done': () => {
    for (const e of document.querySelectorAll('.ev.pick.done[data-action="todo-pick"]')) ui.todoSel.add(e.dataset.id);
    render();
  },
  'todo-sel-delete': () => {
    const ids = [...ui.todoSel].filter(findTodo);
    if (!ids.length || !confirm(`刪除選取的 ${ids.length} 件待辦？刪了就救不回來。`)) return;
    for (const id of ids) deleteTodo(id);
    ui.todoSel = null;
    render();
    toast(`已刪除 ${ids.length} 件`);
  },
  noop: () => {},
  'delete-todo': () => {
    if (confirm(`刪除「${sheetCtx.data.title}」？`)) { deleteTodo(sheetCtx.data.id); closeSheet(); toast('已刪除'); }
  },
  'sheet-step-add': addSheetStep,
  'sheet-step-toggle': el => {
    sheetCtx.data.steps = sheetCtx.data.steps.map(z => z.id === el.dataset.step ? { ...z, done: !z.done } : z);
    sheet.querySelector('#steps').innerHTML = stepsHtml(sheetCtx.data.steps);
  },
  'sheet-step-del': el => {
    sheetCtx.data.steps = sheetCtx.data.steps.filter(z => z.id !== el.dataset.step);
    sheet.querySelector('#steps').innerHTML = stepsHtml(sheetCtx.data.steps);
  },
  'pick-bg': el => savePrefs({ bg: el.dataset.color }),
  'toggle-tab': el => {
    const hid = new Set(store.prefs.hiddenTabs || []);
    const t = el.dataset.tab;
    if (hid.has(t)) hid.delete(t); else hid.add(t);
    savePrefs({ hiddenTabs: [...hid] });
  },
  'tabs-all-on': () => savePrefs({ hiddenTabs: [] }),

  'study-go': el => startStudy(el.dataset.subj),
  'study-stop': () => { stopStudy(); render(); },
  'focus-min': () => { ui.focusMini = true; renderFocus(); },
  'focus-open': () => { ui.focusMini = false; renderFocus(); },
  'timer-remind': el => { T.setRemind(+el.dataset.m); render(); },
  'new-session': openSessionSheet,
  'edit-log': el => openLogSheet(el.dataset.ids.split(',')),
  'delete-log': () => {
    const ids = sheetCtx.data;
    if (!confirm(ids.length > 1 ? `刪除這 ${ids.length} 段讀書紀錄？` : '刪除這筆讀書紀錄？')) return;
    ids.forEach(deleteSession);
    closeSheet();
  },
  'log-day': el => {
    const d = +el.dataset.d;
    ui.logDay = d ? addDays(ui.logDay, d) : today();
    if (ui.logDay > today()) ui.logDay = today();
    render();
  },
  'stat-range': el => { ui.statRange = el.dataset.r; render(); },
  'log-copy': async () => {
    try { await navigator.clipboard.writeText(logText(store, ui.logDay)); toast('已複製，可以貼到 LINE 或筆記'); } catch { toast('複製失敗'); }
  },
  'del-session': el => { if (confirm('刪除這筆讀書紀錄？')) deleteSession(el.dataset.id); },

  'new-course': () => openCourseSheet({}),
  'edit-course': el => { const c = findCourse(el.dataset.id); if (c) openCourseSheet(c); },
  'delete-course': () => {
    if (confirm(`刪除課程「${sheetCtx.data.name}」？（標了這門課的待辦不會被刪）`)) { deleteCourse(sheetCtx.data.id); closeSheet(); toast('已刪除'); }
  },
  'pick-course': el => {
    sheetCtx.data.courseId = el.dataset.course;
    sheet.querySelector('#course-chips').innerHTML = courseChips(el.dataset.course);
  },

  'pick-type': el => {
    sheetCtx.data.type = el.dataset.type;
    sheet.querySelector('#type-chips').innerHTML = typeChips(el.dataset.type);
  },
  'pick-color': el => {
    sheetCtx.data.color = el.dataset.color;
    sheet.querySelector('#color-chips').innerHTML = colorChips(el.dataset.color);
  },
  'close-sheet': closeSheet,
  'delete-event': () => {
    if (confirm(`刪除「${sheetCtx.data.title}」？`)) { deleteEvent(sheetCtx.data.id); closeSheet(); toast('已刪除'); }
  },
  'tags-manage': openTagSheet,
  'tag-color': el => {
    saveTags(tags().map(g => g.id === el.dataset.id ? { ...g, color: TOPIC_COLORS[(TOPIC_COLORS.indexOf(g.color) + 1) % TOPIC_COLORS.length] } : g));
  },
  'tag-rename': el => {
    const g = tags().find(x => x.id === el.dataset.id); if (!g) return;
    const name = prompt('標籤名稱', g.name);
    if (name?.trim()) saveTags(tags().map(x => x.id === g.id ? { ...x, name: name.trim().slice(0, 20) } : x));
  },
  'tag-del': el => {
    const g = tags().find(x => x.id === el.dataset.id);
    if (!g || !confirm(`刪除標籤「${g.name}」？`)) return;
    saveTags(tags().filter(x => x.id !== g.id));
  },
  'nav-more': openMoreSheet,

  export: async () => {
    const json = JSON.stringify(exportData(), null, 2);
    const name = `碩士生活備份_${today()}.json`;
    const file = new File([json], name, { type: 'application/json' });
    // 手機上用分享面板（可直接存到「檔案」/ iCloud），電腦上直接下載
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); } catch { /* 使用者取消 */ }
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  logout: async () => { if (confirm('確定登出？登出後這台裝置看不到雲端資料。')) { await logout(); toast('已登出'); } },
};

Object.assign(actions, goalsActions, moneyActions, cardActions, memoActions, docActions, quizActions, progressActions, fitActions, remindActions, russianActions, englishActions, scriptActions);
const moduleForms = { ...moneyForms, ...cardForms, ...memoForms, ...docForms, ...progressForms, ...fitForms, ...goalsForms, ...remindForms };

document.addEventListener('click', ev => {
  if (ev.target === backdrop) { closeSheet(); return; }
  const el = ev.target.closest('[data-action]');
  if (!el || el.tagName === 'INPUT' || el.tagName === 'SELECT') return;
  const fn = actions[el.dataset.action];
  if (!fn) return;
  ev.preventDefault();
  ev.stopPropagation();
  fn(el);
});

fab.addEventListener('click', () => {
  if (route() === 'study') openSessionSheet();
  else if (route() === 'todo') openTodoSheet({ type: ui.todoFilter === 'all' ? 'homework' : ui.todoFilter, courseId: ui.todoCourse === 'all' ? '' : ui.todoCourse });
  else openEventSheet({ date: route() === 'calendar' ? ui.selDay : today() });
});

// 步驟輸入框按 Enter＝加入步驟，不要送出整個表單
sheet.addEventListener('keydown', ev => {
  if (ev.key === 'Enter' && ev.target.id === 'step-input' && !ev.isComposing) { ev.preventDefault(); addSheetStep(); }
});

// ---------- 表單 ----------
const AUTH_ERRORS = {
  'auth/invalid-credential': 'Email 或密碼錯誤',
  'auth/wrong-password': 'Email 或密碼錯誤',
  'auth/user-not-found': '找不到這個帳號，要先註冊',
  'auth/email-already-in-use': '這個 Email 已經註冊過了，直接登入',
  'auth/weak-password': '密碼至少 6 碼',
  'auth/invalid-email': 'Email 格式不對',
  'auth/network-request-failed': '網路連線失敗',
  'auth/too-many-requests': '嘗試太多次，稍後再試',
};

document.addEventListener('submit', async ev => {
  const form = ev.target;
  const kind = form.dataset.form;
  if (!kind) return;
  ev.preventDefault();
  const f = Object.fromEntries(new FormData(form));

  if (kind === 'event') {
    const title = (f.title || '').trim();
    if (!title) return;
    const e = { ...sheetCtx.data, title, date: f.date, time: f.time || '', note: (f.note || '').trim(), done: !!f.done };
    try { localStorage.setItem('studydash.lastType', e.type); } catch { /* ignore */ }
    saveEvent(e);
    closeSheet();
    toast('已儲存');
  } else if (kind === 'todo') {
    const title = (f.title || '').trim();
    if (!title) return;
    // 已花費：有改才覆寫；同步進來的最新計時狀態以 store 為準
    const cur = findTodo(sheetCtx.data.id) || sheetCtx.data;
    const min = parseInt(f.spentMin, 10);
    const spent = Number.isFinite(min) && min >= 0 && min !== Math.round((sheetCtx.data.spentMs || 0) / 60000) ? min * 60000 : (cur.spentMs || 0);
    const est = parseInt(f.estMin, 10);
    const next = { ...sheetCtx.data, workingSince: cur.workingSince || 0, spentMs: spent, estMin: est > 0 ? est : 0, title, due: f.due || '', note: (f.note || '').trim(), done: !!cur.done };
    // 手動把已花費調多：多出來的也算讀書時數
    const addMin = Math.round((spent - (cur.spentMs || 0)) / 60000);
    if (addMin >= 1 && STUDY_TYPES.includes(next.type)) todoSession(next, addMin);
    const msg = !!f.done !== !!cur.done ? setDone(next, !!f.done) : (saveTodo(next), '');
    closeSheet();
    toast(msg || '已儲存');
  } else if (kind === 'add-todo') {
    const title = (f.title || '').trim();
    if (!title) return;
    saveTodo({
      id: newId(), title, type: ui.todoFilter === 'all' ? 'homework' : ui.todoFilter, courseId: ui.todoCourse === 'all' ? '' : ui.todoCourse,
      due: '', note: '', done: false, steps: [], createdAt: Date.now(),
    });
    const input = view.querySelector('form[data-form="add-todo"] [name=title]');
    if (input) { input.value = ''; input.focus(); }
  } else if (kind === 'course') {
    const name = (f.name || '').trim();
    if (!name) return;
    const slots = parseSlots(f.slots);
    if (f.slots.trim() && !slots.length) { toast('上課時間看不懂，請寫成「二5-6, 四2-4」'); return; }
    saveCourse({ ...sheetCtx.data, name, slots, room: f.room.trim(), teacher: f.teacher.trim(), start: f.start || '', end: f.end || '' });
    closeSheet();
    toast('已儲存');
  } else if (kind === 'session') {
    const minutes = parseInt(f.minutes, 10);
    if (!(minutes > 0)) { toast('分鐘數要大於 0'); return; }
    const ss = { id: newId(), date: f.date, minutes, subject: f.subject, note: (f.note || '').trim(), manual: true, createdAt: Date.now() };
    saveSession(ss);
    closeSheet();
    toast(`記錄了 ${minutes} 分鐘`);
  } else if (kind === 'log') {
    const list = sheetCtx.data.map(id => store.state.sessions.find(x => x.id === id)).filter(Boolean);
    const minutes = parseInt(f.minutes, 10);
    if (f.minutes != null && !(minutes > 0)) { toast('分鐘數要大於 0'); return; }
    for (const x of list) saveSession({ ...x, note: (f.note || '').trim(), subject: f.subject, ...(f.minutes != null ? { minutes } : {}) });
    closeSheet();
    toast('已儲存');
  } else if (kind === 'timer-note') {
    document.activeElement?.blur();
  } else if (kind === 'tag') {
    const name = (f.name || '').trim().slice(0, 20);
    if (!name) return;
    if (tags().some(g => g.name === name)) { toast('已經有這個標籤了'); return; }
    const g = { id: newId(), name, color: TOPIC_COLORS[tags().length % TOPIC_COLORS.length] };
    saveTags([...tags(), g]);
    form.reset();
    form.querySelector('[name=name]').focus();
    toast(`加入標籤「${name}」`);
  } else if (moduleForms[kind]) {
    moduleForms[kind](form, f, sheetCtx?.data, ev.submitter);
  } else if (kind === 'login') {
    const mode = ev.submitter?.value || 'login';
    if (mode === 'reset') {
      const email = (f.email || '').trim();
      if (!email) { toast('先在上面填 Email，再按忘記密碼'); return; }
      try { await resetPassword(email); toast('已寄出重設密碼信，請到信箱（含垃圾郵件）收信'); }
      catch (e) { toast(AUTH_ERRORS[e.code] || `失敗：${e.message}`); }
      return;
    }
    try {
      if (mode === 'signup') await signup(f.email, f.password);
      else await login(f.email, f.password);
      toast(mode === 'signup' ? '註冊成功，已開始同步' : '登入成功，已開始同步');
    } catch (e) {
      toast(AUTH_ERRORS[e.code] || `失敗：${e.message}`);
    }
  }
});

// 計時中的「這次讀什麼」：打字就存（存在這台裝置，跟碼表一樣）
document.addEventListener('input', ev => {
  if (ev.target.dataset?.action === 'timer-note') T.setNote(ev.target.value);
});

document.addEventListener('change', async ev => {
  const el = ev.target;
  if (el.dataset.action === 'custom-bg') { savePrefs({ bg: el.value }); return; }
  if (!['import', 'merge'].includes(el.dataset.action) || !el.files?.[0]) return;
  try {
    const obj = JSON.parse(await el.files[0].text());
    // 不是完整備份（例如課表檔）時，按「匯入備份」也當成「加入檔案」，不會覆蓋
    const partial = !Array.isArray(obj.events) || !Array.isArray(obj.topics);
    if (el.dataset.action === 'merge' || partial) {
      const parts = [['events', '個行程'], ['todos', '個待辦'], ['courses', '門課'], ['topics', '個主題'], ['sessions', '筆讀書紀錄'],
        ['decks', '個卡組'], ['cards', '張字卡'], ['expenses', '筆帳'], ['units', '個單元']]
        .filter(([k]) => obj[k]?.length).map(([k, l]) => `${obj[k].length} ${l}`);
      if (!parts.length) { toast('檔案裡沒有可以加入的資料'); return; }
      if (!confirm(`加入 ${parts.join('、')}？原本的資料不會被刪。`)) return;
      mergeData(obj);
      toast('已加入');
      return;
    }
    if (!confirm(`匯入 ${obj.events.length} 個行程、${obj.topics.length} 個主題？目前的資料會被覆蓋。`)) return;
    await importData(obj);
    toast('匯入完成');
  } catch (e) {
    toast(`匯入失敗：${e.message}`);
  } finally {
    el.value = '';
  }
});

document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && !backdrop.hidden) { closeSheet(); return; }
  if (memoKey(ev)) { ev.preventDefault(); return; }
  if (backdrop.hidden && (cardsKey(ev) || quizKey(ev) || englishKey(ev))) ev.preventDefault();
});

// ---------- 啟動 ----------
window.addEventListener('hashchange', () => { if (sheetCtx?.kind === 'more') closeSheet(); ui.todoSel = null; render(); window.scrollTo(0, 0); });
let wide = matchMedia('(min-width: 900px)').matches;
window.addEventListener('resize', () => {
  const w = matchMedia('(min-width: 900px)').matches;
  if (w !== wide) { wide = w; render(); }
});
// 隔天打開時「今天」要更新；切回 App 時碼表數字要馬上更新
let lastDay = today();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  timerTick();
  if (today() !== lastDay) { lastDay = today(); render(); }
});

// 已經加到主畫面的 iPhone 會用舊的 start_url（#home）打開，手機一律先到主畫面
if (isPhone() && ['', '#home'].includes(location.hash)) history.replaceState(null, '', '#apps');
subscribe(render);
window.addEventListener('drag-end', () => { if (renderLater) { renderLater = false; render(); } });
render();
initStore();
initGoals({ openSheet, closeSheet, toast, render });
initRemind({ openSheet, closeSheet, toast, render });
initTrip({ render });
initRussian({ openSheet, closeSheet, toast, render });
initEnglish({ openSheet, closeSheet, toast, render });
initScript({ toast, render });
initMoney({ openSheet, closeSheet, toast, render, sheetData: () => sheetCtx?.data || null });
initCards({ openSheet, closeSheet, toast, render, sheetData: () => sheetCtx?.data || null });
initMemo({ openSheet, closeSheet, toast, render, sheetData: () => sheetCtx?.data || null });
initDocs({ openSheet, closeSheet, toast, render, sheetData: () => sheetCtx?.data || null });
initQuiz({ openSheet, closeSheet, toast, render });
initProgress({ openSheet, closeSheet, toast, render, sheetData: () => sheetCtx?.data || null });
initFit({ openSheet, closeSheet, toast, render, sheetEl: () => sheet });

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW 註冊失敗', e));
}
