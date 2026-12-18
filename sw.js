// 自己的檔案：先抓網路（有更新馬上生效），離線時用快取。
// Firebase SDK（網址含版本號，不會變）：快取優先，放在換版也不清的 LIB_CACHE（換版後不用重抓，開啟比較快）。
const CACHE = 'studydash-v75';
// 閱讀器函式庫（js/vendor，檔名有版本號）和 pdf.js 的中文字型對照檔（CDN）：抓一次就留著，換版也不清
const LIB_CACHE = 'studydash-lib';
const SHELL = [
  './', './index.html', './css/app.css', './manifest.webmanifest',
  './js/app.js', './js/store.js', './js/views.js', './js/util.js', './js/courses.js', './js/timer.js', './js/firebase-config.js',
  './js/goals.js', './js/remind.js', './js/springboard.js', './js/money.js', './js/cards.js', './js/memo.js', './js/drag.js',
  './js/docs.js', './js/filecache.js', './js/quiz.js', './js/progress.js', './js/progress-preset.json', './js/quiz-rfid.json', './js/quiz-iot.json', './js/quiz-dc.json', './js/quiz-rwst.json', './js/quiz-tsmc.json', './js/cards-preset.json', './js/fit.js', './js/fit-data.js', './js/russian.js', './js/speak.js', './js/ru-lessons.js', './js/ru-grammar.js', './js/ru-words.js', './js/english.js', './js/en-b.js', './js/en-v.js', './js/en-s.js', './js/en-x.js', './js/script.js', './js/script-data.json', './js/trip.js',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== LIB_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(LIB_CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }

  if ((url.hostname === 'cdn.jsdelivr.net' && url.pathname.startsWith('/npm/pdfjs-dist@'))
    || (url.origin === location.origin && url.pathname.includes('/js/vendor/'))) {
    e.respondWith(caches.open(LIB_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }

  if (url.origin !== location.origin) return; // Firestore 等 API 不經過快取

  // no-cache：每次都跟 GitHub 確認有沒有新版（沒變只回 304，很快），不吃瀏覽器 10 分鐘的 HTTP 快取
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html'))),
  );
});
