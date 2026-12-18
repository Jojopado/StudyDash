// 出遊（#trip）：12/19（六）台南一日公車行程 台南火車站 → Hard Off 永康店 → 南紡購物中心 → 回台南火車站。
// 時刻來源：大台南公車官方時刻表（busmap.tainan.gov.tw，查詢日 2026-12-18）；起站準點，中間站是推估（官方表＋Google 地圖對照）。
// 地圖截圖：Google 地圖 12/19 週六的大眾運輸路線；公車照片：Wikimedia Commons（CC BY / CC BY-SA，作者見頁尾）。
import { esc } from './util.js';

const TRIP_DATE = '2026-12-19';
const IMG = 'img/trip/';
const pin = (lat, lon) => `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
const dir = (o, d, mode = 'transit') => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(o)}&destination=${encodeURIComponent(d)}&travelmode=${mode}`;
const live = id => `https://2384.tainan.gov.tw/NewTNBusWeb/ebusInfo.html?Lang=cht&id=${id}`;
const table = id => `https://busmap.tainan.gov.tw/ebus/pathInfoM.jsp?pathId=${id}&locale=zh_TW`;

const HO = '海德沃福 台南永康店 中華路143號';
const NF = '南紡購物中心';
const TS = '台南火車站';

// 站牌（官方座標）
const S = {
  zsD: { short: '火車站 中山路D', name: '臺南火車站(中山路D)', ll: [22.99641, 120.21113] },
  cgB: { short: '火車站 成功路B', name: '臺南火車站(成功路B)', ll: [22.99741, 120.21034] },
  bzsN: { name: '兵仔市（往北，101 下車）', ll: [23.00207, 120.23523] },
  bzsS: { name: '兵仔市（往南，62／15 上車）', ll: [23.00397, 120.23514] },
  sfz: { name: '四份子', ll: [22.99858, 120.23221] },
  nf: { name: '南紡購物中心（中華東路）', ll: [22.99136, 120.233802] },
  nfY: { name: '南紡購物中心(裕農路)', ll: [22.988333, 120.232439] },
  sgl: { name: '香格里拉飯店', ll: [22.99678, 120.214507] },
  zsC: { name: '臺南火車站(中山路C)', ll: [22.996611, 120.211216] },
};
const stopLink = k => `<a href="${pin(...S[k].ll)}" target="_blank" rel="noopener">📍${esc(S[k].name)}</a>`;

const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fmt = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const add = (t, d) => fmt(toMin(t) + d);

// 每段的班次：dep = 在「上車站」大約幾點（起站時刻＋推估），arr = 大約幾點到目的地（含走路）
function rows(list) { return list.sort((a, b) => toMin(a.dep) - toMin(b.dep)); }

// 第 1 段：101 只坐「往府城客運」的班次（官方返程表備註①）；終點寫「成大醫院」的不會到兵仔市
const LEG1 = rows([
  ...['09:40', '10:10', '11:10', '12:05', '13:10', '14:00', '14:50'].map(t => ({ dep: t, r: '101', stop: 'zsD', ride: '9 站・約 11 分', arr: add(t, 14), main: true })),
  ...['09:30', '09:50', '10:30', '11:20', '11:50', '12:20', '12:40', '13:20', '13:40', '14:00', '14:30', '14:50'].map(t => ({ dep: t, r: '19', stop: 'cgB', ride: '7 站＋走 11 分', arr: add(t, 21) })),
]);
// 第 2 段：62（奇美醫院發車 +6 分到兵仔市）、15（奇美醫院發車 +7 分）
const LEG2 = rows([
  ...['10:50', '11:45', '12:00', '12:15', '12:30', '13:00', '13:40', '14:05', '14:15', '15:10', '15:25'].map(t => ({ dep: add(t, 6), r: '62', stop: 'bzsS', ride: '3 站・約 4 分', arr: add(t, 11), main: true })),
  ...['11:00', '11:40', '12:40', '13:20', '13:40', '14:00', '14:20', '14:50', '15:20'].map(t => ({ dep: add(t, 7), r: '15', stop: 'bzsS', ride: '3 站・約 4 分', arr: add(t, 12), main: true })),
]);
// 第 3 段：77（仁德轉運站發車 +9 分到南紡，+25 分到香格里拉飯店）、6（仁德 +15 分到南紡裕農路，官方表到中山路C）
const SIX = [['11:05', '11:45'], ['12:05', '12:45'], ['12:35', '13:15'], ['13:05', '13:45'], ['13:35', '14:15'], ['14:35', '15:15'], ['15:15', '15:55'], ['16:05', '16:45'], ['17:05', '17:45']];
const LEG3 = rows([
  ...['11:00', '11:30', '12:00', '12:30', '13:00', '13:40', '14:00', '14:30', '15:00', '15:30', '16:00', '16:20', '16:40', '17:10', '17:30'].map(t => ({ dep: add(t, 9), r: '77', stop: 'nf', ride: '10 站・約 16 分', arr: add(t, 27), main: true })),
  ...SIX.map(([t, c]) => ({ dep: add(t, 15), r: '6', stop: 'nfY', ride: '15 站・約 25 分', arr: c })),
]);

const ROUTE = {
  101: { cls: 'r101', sign: '101　往「府城客運」', who: '府城客運', id: 2101 },
  19: { cls: 'r19', sign: '19　往「大灣高中」', who: '巨業交通', id: 10019 },
  62: { cls: 'r62', sign: '62　往「高鐵台南站」', who: '興南客運', id: 10265 },
  15: { cls: 'r15', sign: '15　往「大成路口」', who: '巨業交通', id: 10452 },
  77: { cls: 'r77', sign: '77　往「安平漁人碼頭」', who: '巨業交通', id: 1077 },
  6: { cls: 'r6', sign: '6　往「龍崗國小」', who: '統聯客運', id: 10165 },
};
const badge = r => `<span class="tp-bus ${ROUTE[r].cls}">${r}</span>`;

function nowMin() {
  const d = new Date();
  const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return ymd === TRIP_DATE ? d.getHours() * 60 + d.getMinutes() : null;
}

function timeTable(list, head) {
  const now = nowMin();
  const next = now == null ? -1 : list.findIndex(x => toMin(x.dep) >= now);
  return `<div class="tp-tt"><table>
    <thead><tr><th>上車約</th><th>公車</th><th>上車站</th><th>${esc(head)}</th></tr></thead>
    <tbody>${list.map((x, i) => `<tr class="${now != null && i < next || next === -1 && now != null ? 'past' : ''}${i === next ? ' next' : ''}${x.main ? '' : ' alt'}">
      <td><b>${x.dep}</b>${i === next ? '<span class="tp-next">下一班</span>' : ''}</td>
      <td>${badge(x.r)}</td>
      <td>${esc(S[x.stop].short || S[x.stop].name.replace(/（.*）/, ''))}<div class="sub">${esc(x.ride)}</div></td>
      <td>${x.arr}</td></tr>`).join('')}</tbody></table></div>`;
}

const shot = (file, cap) => `<figure class="tp-shot"><a href="${IMG}${file}" target="_blank"><img src="${IMG}${file}" alt="${esc(cap)}"></a><figcaption>${esc(cap)}（點圖放大）</figcaption></figure>`;
const busPhoto = (file, cap) => `<figure class="tp-busimg"><img src="${IMG}${file}" alt="${esc(cap)}"><figcaption>${esc(cap)}</figcaption></figure>`;
const links = arr => `<div class="tp-links">${arr.map(([t, u]) => `<a class="btn small" href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div>`;

function steps(arr) {
  return `<table class="tp-steps"><tbody>${arr.map(([ico, a, b]) => `<tr><td class="tp-ico">${ico}</td><td><b>${a}</b>${b ? `<div class="sub">${b}</div>` : ''}</td></tr>`).join('')}</tbody></table>`;
}

export function renderTrip() {
  return `<div class="page-head"><h1>🚌 出遊・12/19（六）台南</h1></div>
  <div class="grid tp">
    <section class="card tp-wide">
      <h2>行程總覽</h2>
      <div class="tp-tt"><table class="tp-sum">
        <thead><tr><th>段</th><th>怎麼去</th><th>上車站 → 下車站</th><th>停幾站</th><th>全程</th><th>票價</th></tr></thead>
        <tbody>
          <tr><td>① 火車站 → Hard Off</td><td>${badge(101)}<div class="sub">備案 ${badge(19)}</div></td><td>臺南火車站(中山路D) → 兵仔市</td><td>9 站</td><td>約 20 分<div class="sub">走 5＋車 11＋走 3</div></td><td>18 元</td></tr>
          <tr><td>② Hard Off → 南紡</td><td>${badge(62)} ${badge(15)}<div class="sub">或走路 20 分</div></td><td>兵仔市 → 南紡購物中心</td><td>3 站</td><td>約 10 分<div class="sub">走 3＋車 4＋走 1</div></td><td>18 元</td></tr>
          <tr><td>③ 南紡 → 火車站</td><td>${badge(77)}<div class="sub">備案 ${badge(6)}</div></td><td>南紡購物中心 → 香格里拉飯店</td><td>10 站</td><td>約 20 分<div class="sub">車 16＋走 2（到後站）</div></td><td>18 元</td></tr>
        </tbody></table></div>
      <div class="tp-warn">
        <div>⏰ <b>兩家店週六都 11:00 才開</b>（Hard Off 11:00–22:00、南紡 11:00 起）→ 9 點出發會在門口等，建議搭 <b>10:10 或 11:10 的 101</b>。</div>
        <div>⚠️ <b>101 要看車頭終點是「府城客運」</b>才會到兵仔市；寫「成大醫院」的半路就結束（表裡只列會到的班次）。</div>
        <div>💳 上車、下車<b>都要刷卡</b>（悠遊卡／一卡通，一段 18 元）。時刻表「起站準點、其他站是預估」，請提早 5 分鐘到站，出門前按下面「即時動態」看車到哪。</div>
      </div>
      ${links([['🗺️ 全程 Google 地圖', `https://www.google.com/maps/dir/${encodeURIComponent(TS)}/${encodeURIComponent(HO)}/${encodeURIComponent(NF)}/${encodeURIComponent(TS)}`], ['🚏 大台南公車即時動態', 'https://2384.tainan.gov.tw/NewTNBusWeb/']])}
    </section>

    <section class="card tp-wide">
      <h2>① 台南火車站 → Hard Off 永康店（海德沃福）</h2>
      ${steps([
        ['🚶', '前站出口出來，往前走到站前圓環，沿圓環走到左前方的中山路（約 5 分、350 公尺）', '站牌「臺南火車站(中山路D)」在中山路上、台南大飯店旁（站前廣場在施工，跟著地圖走）'],
        ['🚌', `搭 ${badge(101)}　車頭顯示「${esc(ROUTE[101].sign)}」`, '坐 9 站、約 11 分（臺南公園→小東路→成功大學→成大醫院→無障礙福利之家→光明街口→四份子→中華小東路口→<b>兵仔市</b>）'],
        ['🔔', '「兵仔市」按鈴下車', '下車在中華路東側（獅子王親子樂園門口）'],
        ['🚶', '過中華路到對面，往北走約 3 分、170 公尺', 'Hard Off 在「全國電子 Digital City 永康中華店」1 樓，地址：永康區中華路 143 號'],
      ])}
      ${links([['🗺️ Google 路線', dir(TS, HO)], ['📍 上車站 中山路D', pin(...S.zsD.ll)], ['📍 下車站 兵仔市', pin(...S.bzsN.ll)], ['🚏 101 即時動態', live(2101)], ['📄 101 官方時刻表', table(2101)]])}
      <h3>班次（9:00–15:00，灰色＝備案 19 路）</h3>
      ${timeTable(LEG1, '到 Hard Off 約')}
      <div class="sub">101 每小時大約 1 班（10:10 之後下一班是 11:10）。錯過可改搭 ${badge(19)}：在「臺南火車站(成功路B)」（站前圓環往北的成功路上）上車，坐 7 站到「四份子」下車，再走 11 分、800 公尺。${stopLink('cgB')}　${stopLink('sfz')}</div>
      <div class="tp-imgs">
        ${shot('walk0.jpg', '火車站前站 → 中山路D 站牌（走 5 分）')}
        ${shot('leg1.jpg', '101：中山路D → 兵仔市（9 站、11 分）')}
        ${shot('walk1.jpg', '兵仔市下車 → Hard Off（3 分）')}
      </div>
      <div class="tp-imgs bus">${busPhoto('bus101.jpg', '府城客運的大台南公車（白色車身，照片是同公司 902 路；101 看車頭 LED「101」）')}</div>
    </section>

    <section class="card tp-wide">
      <h2>② Hard Off → 南紡購物中心</h2>
      ${steps([
        ['🚶', '出店門往北（右手邊）沿中華路走約 3 分、210 公尺', '站牌「兵仔市」（往南的那一側，跟 Hard Off 同一邊，不用過馬路）'],
        ['🚌', `搭 ${badge(62)}（往高鐵台南站）或 ${badge(15)}（往大成路口），先來先坐`, '坐 3 站、約 4 分（中華小東路口→中華東路平實三街口→<b>南紡購物中心</b>）'],
        ['🔔', '「南紡購物中心」按鈴下車', '下車後走約 1 分就到商場入口'],
        ['🚶', '不想等車：沿中華路一直往南走 1.5 公里、約 20 分', '中華路一路直走就是中華東路，南紡在左手邊'],
      ])}
      ${links([['🗺️ Google 路線', dir(HO, NF)], ['📍 上車站 兵仔市', pin(...S.bzsS.ll)], ['📍 下車站 南紡', pin(...S.nf.ll)], ['🚏 62 即時', live(10265)], ['🚏 15 即時', live(10452)], ['📄 62 時刻表', table(10265)], ['📄 15 時刻表', table(10452)]])}
      <h3>班次（10:30–15:30，兩條都可以坐）</h3>
      ${timeTable(LEG2, '到南紡 約')}
      <div class="sub">兵仔市的時間是用起站（奇美醫院）時刻推估的，±5 分。12:00–14:30 最密，大約每 10–20 分一班。</div>
      <div class="tp-imgs">
        ${shot('walk2.jpg', 'Hard Off → 兵仔市（往南）站牌（3 分）')}
        ${shot('leg2.jpg', '62／15：兵仔市 → 南紡購物中心（3 站、4 分）')}
      </div>
      <div class="tp-imgs bus">
        ${busPhoto('bus62.jpg', '62 是興南客運：可能是這種綠白車…')}
        ${busPhoto('bus62b.jpg', '…或白色電動車，看 LED「62」')}
        ${busPhoto('bus15.jpg', '15 是巨業交通：白底彩色線條（照片是 19 路，同公司同款）')}
      </div>
    </section>

    <section class="card tp-wide">
      <h2>③ 南紡購物中心 → 台南火車站（回程）</h2>
      ${steps([
        ['🚏', '回到剛剛下車的「南紡購物中心」站牌（中華東路上）', '77 就在同一個站牌上車'],
        ['🚌', `搭 ${badge(77)}　車頭顯示「${esc(ROUTE[77].sign)}」`, '坐 10 站、約 16 分（…勝利路→成大光復校區→<b>香格里拉飯店</b>）'],
        ['🔔', '「香格里拉飯店」按鈴下車', ''],
        ['🚶', '走約 2 分、130 公尺到台南車站<b>後站</b>', '想到前站：從車站地下道穿過去'],
      ])}
      ${links([['🗺️ Google 路線', dir(NF, TS)], ['📍 上車站 南紡', pin(...S.nf.ll)], ['📍 下車站 香格里拉', pin(...S.sgl.ll)], ['🚏 77 即時', live(1077)], ['📄 77 時刻表', table(1077)], ['📍 備案 6 路站牌（裕農路）', pin(...S.nfY.ll)]])}
      <h3>班次（11:00–18:00，灰色＝備案 6 路）</h3>
      ${timeTable(LEG3, '到火車站 約')}
      <div class="sub">${badge(6)} 在商場<b>後面裕農路</b>的「南紡購物中心(裕農路)」上車，比較慢但直接到<b>前站</b>「臺南火車站(中山路C)」。</div>
      <div class="tp-imgs">${shot('leg3.jpg', '77：南紡購物中心 → 香格里拉飯店（10 站、16 分）')}</div>
      <div class="tp-imgs bus">${busPhoto('bus15.jpg', '77 也是巨業交通：白底彩色線條，看 LED「77」')}${busPhoto('bus6.jpg', '6 是統聯客運（照片是同公司 9 路，6 路可能是大車）')}</div>
    </section>

    <section class="card tp-wide">
      <h2>資料來源</h2>
      <div class="sub">時刻：大台南公車官方時刻表（101 版 2026/11/11、19 版 2026/10/03、62 版 2025/02/17、15 版 2026/09/01、77 版 2026/10/03、6 版 2026/12/06），12/18 查。12/19 沒有影響這幾條路線的交管公告（12/20 半馬的管制是隔天）。<br>
      地圖：Google 地圖（12/19 週六大眾運輸路線）。店家營業時間：Google 地圖。<br>
      公車照片：Wikimedia Commons，S5A-0043（CC BY 4.0）、顏嘉佑（CC BY-SA 4.0）。</div>
    </section>
  </div>`;
}

// 出遊當天開著頁面時，每分鐘更新「下一班」
let ctx = null;
export function initTrip(c) {
  ctx = c;
  setInterval(() => { if (location.hash === '#trip' && nowMin() != null) ctx.render(); }, 60000);
}
