const STORAGE_KEY = 'jiji-watch-log-v1';
const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  library: '<path d="M4 4h16v16H4zM8 4v16M4 8h4M4 12h4M4 16h4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  stats: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  settings: '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.4 1.4-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56v.08h-2v-.08a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-1.4-1.4.06-.06A1.7 1.7 0 0 0 9.46 15a1.7 1.7 0 0 0-1.56-1.03h-.08v-2h.08A1.7 1.7 0 0 0 9.46 10a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.4-1.4.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 13.43 5.5v-.08h2v.08a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.4 1.4-.06.06a1.7 1.7 0 0 0-.34 1.88A1.7 1.7 0 0 0 20.96 11h.08v2h-.08A1.7 1.7 0 0 0 19.4 15Z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4"/>',
  'layout-grid': '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  'layout-list': '<path d="M4 6h16M4 12h16M4 18h16"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  play: '<path d="m9 6 9 6-9 6Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12 18.5 5.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5"/>',
};

const navItems = [
  {id: 'home', label: '首页', icon: 'home'},
  {id: 'library', label: '作品库', icon: 'library'},
  {id: 'calendar', label: '日历', icon: 'calendar'},
  {id: 'stats', label: '统计', icon: 'stats'},
  {id: 'settings', label: '我的', icon: 'settings'},
];

const demoData = {
  works: [
    {id: 'w1', title: '雾港来信', creator: '林见山', platform: '红果短剧', status: 'watching', updateStatus: '连载中', totalEpisodes: 24, watchedEpisodes: 12, rating: 4.5, tags: ['悬疑', '都市'], cover: 'cover-ocean', coverText: '雾港\n来信', lastWatched: '2026-11-30', nextUpdate: '2026-12-01', review: '节奏很稳，线索藏得很漂亮。'},
    {id: 'w2', title: '长夜微光', creator: '周知夏', platform: '抖音短剧', status: 'watching', updateStatus: '连载中', totalEpisodes: 18, watchedEpisodes: 7, rating: 4, tags: ['情感', '治愈'], cover: 'cover-plum', coverText: '长夜\n微光', lastWatched: '2026-11-29', nextUpdate: '2026-12-02', review: ''},
    {id: 'w3', title: '旧城拾光', creator: '苏木', platform: '快手短剧', status: 'watching', updateStatus: '已完结', totalEpisodes: 12, watchedEpisodes: 4, rating: 3.5, tags: ['年代', '家庭'], cover: 'cover-sand', coverText: '旧城\n拾光', lastWatched: '2026-11-27', nextUpdate: '', review: ''},
    {id: 'w4', title: '山海之间', creator: '闻舟', platform: '红果短剧', status: 'want', updateStatus: '已完结', totalEpisodes: 20, watchedEpisodes: 0, rating: 0, tags: ['古装', '成长'], cover: 'cover-night', coverText: '山海\n之间', lastWatched: '', nextUpdate: '', review: ''},
    {id: 'w5', title: '夏日回声', creator: '周予安', platform: '小红书', status: 'done', updateStatus: '已完结', totalEpisodes: 16, watchedEpisodes: 16, rating: 5, tags: ['青春', '校园'], cover: 'cover-rose', coverText: '夏日\n回声', lastWatched: '2026-11-20', nextUpdate: '', review: '今年最轻盈的一部。'},
    {id: 'w6', title: '第七码头', creator: '沈砚', platform: '哔哩哔哩', status: 'paused', updateStatus: '停更', totalEpisodes: 10, watchedEpisodes: 3, rating: 3, tags: ['悬疑', '冒险'], cover: 'cover-moss', coverText: '第七\n码头', lastWatched: '2026-10-18', nextUpdate: '', review: ''},
  ],
  events: [
    {id: 'e1', workId: 'w1', date: '2026-11-30', count: 2, note: '看到第 12 集', type: 'watch'},
    {id: 'e2', workId: 'w2', date: '2026-11-29', count: 2, note: '看到第 7 集', type: 'watch'},
    {id: 'e3', workId: 'w5', date: '2026-11-20', count: 3, note: '完成《夏日回声》', type: 'finish'},
    {id: 'e4', workId: 'w3', date: '2026-11-27', count: 2, note: '看到第 4 集', type: 'watch'},
    {id: 'e5', workId: 'w1', date: '2026-11-24', count: 3, note: '看到第 10 集', type: 'watch'},
  ],
  schedules: [
    {date: '2026-11-30', workId: 'w1', label: '更新 2 集'},
    {date: '2026-12-01', workId: 'w1', label: '更新 1 集'},
    {date: '2026-12-02', workId: 'w2', label: '更新 2 集'},
    {date: '2026-12-04', workId: 'w1', label: '更新 1 集'},
    {date: '2026-12-06', workId: 'w2', label: '更新 2 集'},
  ]
};

const emptyData = {works: [], events: [], schedules: [], lists: [], monitors: []};
const PLATFORM_STORAGE_KEY = 'jiji-custom-platforms-v1';
const QUICK_RECORD_STORAGE_KEY = 'jiji-quick-record-v1';
const RELEASE_NOTES_STORAGE_KEY = 'jiji-release-notes-v1';
const RELEASE_NOTES_VERSION = '2026-12-18-v1.3.2';
const APK_DOWNLOAD_URL = 'https://wwbtm.lanzoum.com/b01i62pfaj';
const APP_VERSION_CODE = 17;
const APP_VERSION_NAME = '1.3.2';
const APP_UPDATE_MANIFEST_URL = 'https://arevoid.github.io/juji/version.json';
const APP_UPDATE_SNOOZE_KEY = 'jiji-app-update-snooze-v1';
const HOME_COMPACT_STORAGE_KEY = 'jiji-home-compact-v1';
const LIBRARY_VIEW_MODE_STORAGE_KEY = 'jiji-library-view-mode-v1';
const RELEASE_HISTORY = [
  {version:'1.3.2', date:'2026-12-18', title:'NovelaPlay 短链识别', items:[
    '修复 NovelaPlay 分享短链（/s/...）无法识别的问题，粘贴短链即可导入或加入监测。'
  ]},
  {version:'1.3.1', date:'2026-12-18', title:'HiTwo 按名称搜索', items:[
    'HiTwo 导入与添加监测支持按剧名搜索：扫描官网目录匹配作品，点选即可导入或加入监测。',
    '粘贴 HiTwo App 分享邀请链接时给出明确提示，请改搜剧名或粘贴官网详情链接。'
  ]},
  {version:'1.3.0', date:'2026-12-18', title:'HiTwo 监测与导入', items:[
    '监测看板新增 HiTwo：粘贴作品详情链接即可加入监测，正片与预告分开计数，有新集时标记 NEW。',
    'HiTwo 无平台更新时间，卡片显示本机检测到更新的时间；监测到更新自动标记到更新日历，并与作品库打通。',
    '添加作品的平台导入新增 HiTwo：粘贴作品详情链接即可导入标题、作者、封面和正片集数，导入后可一键加入监测。'
  ]},
  {version:'1.2.1', date:'2026-12-18', title:'修复一些已知问题', items:[
    '修复一些已知问题'
  ]},
  {version:'1.2.0', date:'2026-12-17', title:'YouTube 监测', items:[
    '监测看板新增 YouTube：粘贴频道链接或视频链接即可加入监测，有新视频时标记 NEW 并显示平台更新时间。',
    '修复添加监测时作品名过长导致「加入监测」按钮变形的问题。',
    '监测卡片「平台更新」与「上次检查」字号颜色统一。',
    '监测到新集或新视频时，自动在更新日历对应日期加上标记，首页周历和完整日历都能看到。'
  ]},
  {version:'1.1.1', date:'2026-12-17', title:'监测看板', items:[
    '首页新增监测看板入口，可搜索或粘贴链接添加 CLIFF、NovelaPlay 作品监测，作品库已有作品可一键加入。',
    '正片、特别篇与预告分开计数，有新集时首页与看板标记 NEW。',
    '监测作品与作品库打通，新集自动更新作品库总集数。',
    '打开应用自动检查，应用开着时每 15 分钟检查一次，也可手动刷新。',
    '监测卡片显示最新更新时间：CLIFF 显示平台发布时间，NovelaPlay 显示本机检测到更新的时间。'
  ]},
  {version:'1.0.9', date:'2026-12-13', title:'作品库模式记忆', items:[
    '记住作品库最近使用的封面、列表或简洁模式。',
    '刷新页面或重新打开软件后，继续使用上次选择的展示模式。',
    '更新缓存版本，确保本次修复可以正常加载。'
  ]},
  {version:'1.0.8', date:'2026-12-10', title:'作品库展示优化', items:[
    '统一封面、列表和简洁模式的作者·平台显示。',
    '简洁模式卡片间距与列表模式统一，优化标题、集数和观看状态排布。',
    '封面模式移除集数进度和评分显示，观看状态回到标题行右侧。'
  ]},
  {version:'1.0.7', date:'2026-12-10', title:'首页简洁模式', items:[
    '首页新增简洁模式，可通过右上角图标切换。',
    '继续观看卡片改为紧凑展示，仅保留名称、作者·平台、评分和当前集数。',
    '点击当前集数即可记录下一集，保留原有观看记录流程。',
    '优化移动端卡片高度和长标题显示。'
  ]},
  {version:'1.0.6', date:'2026-12-09', title:'APK 封面与观看记录修复', items:[
    '修复 APK 中 CLIFF 作品封面无法显示的问题。',
    '修复添加作品时填写观看集数后，最近记录和日历没有记录的问题。',
    '支持从观看集数进入记录，长按编辑观看时间、价格和评论。',
    '移除“我的”中的 APK 下载入口。'
  ]},
  {version:'1.0.5', date:'2026-12-09', title:'作品导入与更新检查', items:[
    '支持从 CLIFF 搜索或粘贴作品链接导入作品信息。',
    '自动识别封面、作品名称、主创、集数和标签。',
    '新增手动检查更新，可检查网页版本和 APK。',
    '修复部署后作品导入代理不可用的问题。'
  ]},
  {version:'1.0.4', date:'2026-12-09', title:'APK 更新能力', items:[
    'APK 新增版本检查机制，可提示新版本。',
    '支持从 APK 内打开更新日志和下载新版本。',
    '优化外部作品链接、网络图片和 APK 下载的返回行为。',
    '修复覆盖安装时的签名和版本兼容问题。'
  ]},
  {version:'1.0.3', date:'2026-12-06', title:'移动端体验优化', items:[
    '优化 Android 状态栏和底部导航的显示区域。',
    '返回操作优先关闭弹窗或返回上一页，不直接退出应用。',
    '修复数据导入按钮无响应的问题。',
    '支持稳定签名 APK 覆盖安装并保留本地数据。'
  ]},
  {version:'1.0.2', date:'2026-12-06', title:'清单与日历记录', items:[
    '新增我的清单，可创建多个清单并分享给别人。',
    '清单支持通过分享码导入，作品可选择加入作品库。',
    '观看记录支持填写观看时间、本次评论和单集价格。',
    '支持快速记录模式，可选择是否跳过填写弹窗。',
    '消费统计支持全集价格、单集价格和特殊集数价格。',
    '更新日历支持同一天记录多集更新，并修复旧记录被覆盖的问题。',
    '优化长标题和长作品名称在移动端的显示效果。'
  ]}
];
const CLIFF_ORIGIN = 'https://watchcliff.com';
const CLIFF_LOCAL_PROXY = '/api/cliff';
const CLIFF_REMOTE_PROXY = `https://proxy.cors.dev/${CLIFF_ORIGIN}/api`;
const CLIFF_API_BASE = ['localhost', '127.0.0.1'].includes(location.hostname) ? CLIFF_LOCAL_PROXY : CLIFF_REMOTE_PROXY;
const NOVELAPLAY_ORIGIN = 'https://novelaplay.app';
const NOVELAPLAY_LOCAL_PROXY = '/api/novelaplay';
const NOVELAPLAY_REMOTE_PROXY = 'https://proxy.cors.dev/https://novelaplay.app/zh';
const NOVELAPLAY_SEARCH_PROXY = 'https://r.jina.ai/http://novelaplay.app/zh';
const NOVELAPLAY_API_BASE = ['localhost', '127.0.0.1'].includes(location.hostname) ? NOVELAPLAY_LOCAL_PROXY : NOVELAPLAY_REMOTE_PROXY;
const YOUTUBE_ORIGIN = 'https://www.youtube.com';
const YOUTUBE_LOCAL_PROXY = '/api/youtube';
const YOUTUBE_REMOTE_PROXY = 'https://proxy.cors.dev/https://www.youtube.com';
const YOUTUBE_API_BASE = ['localhost', '127.0.0.1'].includes(location.hostname) ? YOUTUBE_LOCAL_PROXY : YOUTUBE_REMOTE_PROXY;
const HITWO_ORIGIN = 'https://xkhuyu.top';
const HITWO_LOCAL_PROXY = '/api/hitwo';
const HITWO_REMOTE_PROXY = 'https://proxy.cors.dev/https://xkhuyu.top';
const PRESET_PLATFORMS = ['红果','B站','抖音','果洞','甜橘','EGGJELLY','Hitwo','CLIFF','NaisTV','Novela Play'];
const demoWorkIds = new Set(demoData.works.map(work => work.id));
let customPlatforms = loadCustomPlatforms();

let state = loadData();
let currentView = 'home';
let homeCompactMode = loadHomeCompactMode();
let listsBackAction = 'back-settings';
let listsContextActions = '';
let libraryStatus = 'all';
let libraryQuery = '';
let libraryViewMode = loadLibraryViewMode();
let homeCalendarOffset = 0;
const calendarNow = parseISODate(todayISO());
let calendarDate = new Date(calendarNow.getFullYear(), calendarNow.getMonth(), 1);
let selectedCalendarDate = todayISO();

function icon(name) { return `<span class="icon" data-icon="${name}"></span>`; }
function hydrateIcons(root = document) { root.querySelectorAll('[data-icon]').forEach(el => { const name = el.dataset.icon; el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.film}</svg>`; }); }
function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
function purgeDemoData(data) {
  const next = data && typeof data === 'object' ? clone(data) : clone(emptyData);
  next.works = Array.isArray(next.works) ? next.works.filter(work => !demoWorkIds.has(work.id)) : [];
  next.events = Array.isArray(next.events) ? next.events.filter(event => !demoWorkIds.has(event.workId)) : [];
  next.schedules = Array.isArray(next.schedules) ? next.schedules.filter(schedule => !demoWorkIds.has(schedule.workId)) : [];
  next.lists = Array.isArray(next.lists) ? next.lists : [];
  return {...next, works: next.works, events: next.events, schedules: next.schedules};
}
function dedupeWatchEvents(data) {
  if (!data || !Array.isArray(data.events)) return data;
  const seen = new Set();
  data.events = data.events.filter(event => {
    if (event.type !== 'watch' || event.source !== 'session') return true;
    const price = Object.prototype.hasOwnProperty.call(event, 'price') ? Math.max(0, Number(event.price) || 0) : null;
    const key = JSON.stringify([event.workId, event.date, Number(event.fromEpisode) || 0, Number(event.toEpisode) || 0, event.comment || '', price]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return data;
}
function ensureWatchEventIds(data) {
  if (!data || !Array.isArray(data.events)) return data;
  data.events.forEach(event => { if (!event.id) event.id = uid('event'); });
  return data;
}
function ensureDataShape(data) {
  const next = data && typeof data === 'object' ? data : clone(emptyData);
  ['works', 'events', 'schedules', 'lists', 'monitors'].forEach(key => { if (!Array.isArray(next[key])) next[key] = []; });
  next.schedules.forEach(schedule => {
    if (!schedule.id) schedule.id = uid('schedule');
    if (schedule.source === 'monitor') return;
    const episodes = Array.isArray(schedule.episodes) ? parseUpdateEpisodes(schedule.episodes.join('、')) : parseUpdateEpisodes(schedule.label);
    if (episodes.length) {
      schedule.episodes = episodes;
      schedule.label = formatUpdateEpisodes(episodes);
    }
  });
  return next;
}
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return clone(emptyData);
    const saved = JSON.parse(raw);
    const next = ensureWatchEventIds(dedupeWatchEvents(ensureDataShape(saved)));
    if (JSON.stringify(next) !== JSON.stringify(saved)) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch { return clone(emptyData); }
}
function saveData() { try { state = ensureDataShape(state); dedupeWatchEvents(state); localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); document.querySelector('.sync-pill')?.replaceChildren(...[Object.assign(document.createElement('span'), {className: 'sync-dot'}), document.createTextNode('本地已保存')]); return true; } catch (error) { console.error(error); toast('保存失败：本地空间不足，请换用更小的封面'); return false; } }
function quickRecordEnabled() { try { return localStorage.getItem(QUICK_RECORD_STORAGE_KEY) === '1'; } catch { return false; } }
function loadHomeCompactMode() { try { return localStorage.getItem(HOME_COMPACT_STORAGE_KEY) === '1'; } catch { return false; } }
function saveHomeCompactMode() { try { localStorage.setItem(HOME_COMPACT_STORAGE_KEY, homeCompactMode ? '1' : '0'); } catch {} }
function loadLibraryViewMode() { try { const saved = localStorage.getItem(LIBRARY_VIEW_MODE_STORAGE_KEY); return ['cover', 'list', 'compact'].includes(saved) ? saved : 'cover'; } catch { return 'cover'; } }
function saveLibraryViewMode() { try { localStorage.setItem(LIBRARY_VIEW_MODE_STORAGE_KEY, libraryViewMode); } catch {} }
function syncQuickRecordSetting() { const input = document.querySelector('#quick-record-toggle'); if (input) input.checked = quickRecordEnabled(); }
function loadCustomPlatforms() { try { const saved = JSON.parse(localStorage.getItem(PLATFORM_STORAGE_KEY) || '[]'); return Array.isArray(saved) ? saved.filter(platform => platform && platform.name).map(platform => ({name:String(platform.name), link:String(platform.link || '')})) : []; } catch { return []; } }
function saveCustomPlatforms() { localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(customPlatforms)); }
function uid(prefix='id') { return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function beijingTodayParts() {
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(new Date());
  return Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, part.value]));
}
function todayISO() { const parts = beijingTodayParts(); return `${parts.year}-${parts.month}-${parts.day}`; }
function parseISODate(value) { const [year, month, day] = String(value || todayISO()).split('-').map(Number); return new Date(year, (month || 1) - 1, day || 1, 12); }
function getWork(id) { return state.works.find(w => w.id === id); }
function statusLabel(status) { return ({all:'全部', watching:'在看', want:'想看', done:'已看', paused:'搁置', dropped:'弃剧'})[status] || status; }
function statusClass(status) { return `status-${status}`; }
function dateLabel(date) { if (!date) return '未记录'; const d = parseISODate(date); return `${d.getMonth()+1}月${d.getDate()}日`; }
function dateLong(date) { if (!date) return ''; const d = parseISODate(date); return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`; }
function stars(rating) { return rating ? `★ ${rating.toFixed(1)}` : '未评分'; }
function progress(work) { return work.totalEpisodes ? Math.round((work.watchedEpisodes / work.totalEpisodes) * 100) : 0; }
function episodePriceRecords(work) { return (state.events || []).filter(event => event.workId === work.id && event.type === 'watch' && Object.prototype.hasOwnProperty.call(event, 'price')); }
function episodePriceOverrides(work) {
  const watchedEpisodes = Math.max(0, Number(work.watchedEpisodes) || 0);
  const overrides = new Map();
  episodePriceRecords(work).forEach(event => {
    const price = Math.max(0, Number(event.price) || 0);
    const fromEpisode = Math.max(1, Number(event.fromEpisode) || 1);
    const toEpisode = Math.max(fromEpisode, Number(event.toEpisode) || fromEpisode);
    for (let episode = fromEpisode; episode <= toEpisode && episode <= watchedEpisodes; episode += 1) {
      if (!overrides.has(episode)) overrides.set(episode, price);
    }
  });
  return overrides;
}
function workCost(work) {
  const total = Math.max(0, Number(work.priceTotal) || 0);
  if (total > 0) return total;
  const perEpisode = Math.max(0, Number(work.pricePerEpisode) || 0);
  const watchedEpisodes = Math.max(0, Number(work.watchedEpisodes) || 0);
  const overrides = episodePriceOverrides(work);
  let cost = 0;
  for (let episode = 1; episode <= watchedEpisodes; episode += 1) cost += overrides.has(episode) ? overrides.get(episode) : perEpisode;
  return cost;
}
function workCostBasis(work) {
  const total = Math.max(0, Number(work.priceTotal) || 0);
  if (total > 0) return `全集价格 ¥${formatPrice(total)}（不重复计费）`;
  const perEpisode = Math.max(0, Number(work.pricePerEpisode) || 0);
  const watchedEpisodes = Math.max(0, Number(work.watchedEpisodes) || 0);
  const overrideCount = episodePriceOverrides(work).size;
  if (overrideCount && perEpisode > 0) return `单集 ¥${formatPrice(perEpisode)}，${overrideCount} 集按记录价格`;
  if (overrideCount) return `${overrideCount} 集按观看记录价格`;
  return `单集 ¥${formatPrice(perEpisode)} × ${watchedEpisodes} 集`;
}
function formatPrice(value) { return Number(value || 0).toLocaleString('zh-CN', {minimumFractionDigits: 0, maximumFractionDigits: 2}); }
function localISO(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function weekdayLabel(day) { return ['日','一','二','三','四','五','六'][Number(day) || 0]; }
function nthLabel(nth) { return ({1:'第一个',2:'第二个',3:'第三个',4:'第四个',5:'第五个'})[Number(nth)] || '第一个'; }
function customUnitLabel(unit) { return ({day:'天', week:'周', month:'月', year:'年'})[unit] || '天'; }
function updateRuleLabel(rule, dateValue=todayISO(), meta={}) {
  const date = parseISODate(dateValue || todayISO());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = Number.isFinite(Number(meta.weekday)) ? Number(meta.weekday) : date.getDay();
  const monthday = Number.isFinite(Number(meta.monthday)) ? Number(meta.monthday) : day;
  const nth = Number.isFinite(Number(meta.nth)) ? Number(meta.nth) : Math.ceil(day / 7);
  if (rule === 'daily') return '每天';
  if (rule === 'weekdays') return '工作日（周一至周五）';
  if (rule === 'weekly') return `每周（周${weekdayLabel(weekday)}）`;
  if (rule === 'monthly') return `每月（${monthday}日）`;
  if (rule === 'monthlyNth') return `每月（${nthLabel(nth)}周${weekdayLabel(weekday)}）`;
  if (rule === 'monthEnd') return '每月底（公历每月最后一天）';
  if (rule === 'yearly') return `每年（${month}月${day}日）`;
  if (rule === 'lunarYearly') return '农历每年（按所选日期）';
  if (rule === 'custom') return meta.customLabel || `自定义（每${Number(meta.customInterval) || Number(meta.intervalDays) || 1}${customUnitLabel(meta.customUnit || 'day')}）`;
  return '一次性日程';
}
function updateRuleHelp(rule) { return ({once:'只在选定日期提醒一次', daily:'从开始日期起每天安排更新', weekdays:'周一至周五安排更新', weekly:'按选定的星期重复安排', monthly:'按选定的日期重复安排', monthlyNth:'按每月第几个星期重复安排', monthEnd:'按公历每月最后一天重复安排', yearly:'按每年同一日期重复安排', lunarYearly:'按农历每年重复安排', custom:'按自定义间隔重复安排'})[rule] || ''; }
function updateRuleMeta() {
  const dateInput = document.querySelector('#form-update');
  const ruleInput = document.querySelector('#form-update-rule');
  if (!dateInput || !ruleInput) return {};
  const date = parseISODate(dateInput.value || todayISO());
  const weekdayInput = document.querySelector('#form-update-weekday');
  const monthdayInput = document.querySelector('#form-update-monthday');
  const nthInput = document.querySelector('#form-update-nth');
  if (weekdayInput) weekdayInput.value = date.getDay();
  if (monthdayInput) monthdayInput.value = date.getDate();
  if (nthInput) nthInput.value = Math.ceil(date.getDate() / 7);
  return {weekday:date.getDay(), monthday:date.getDate(), nth:Math.ceil(date.getDate() / 7), intervalDays:Number(ruleInput.dataset.intervalDays) || 1, customInterval:Number(ruleInput.dataset.customInterval) || 1, customUnit:ruleInput.dataset.customUnit || 'day', customLabel:ruleInput.dataset.customLabel || ''};
}
function updateRuleVisibility(rule) {
  const dateInput = document.querySelector('#form-update');
  const ruleInput = document.querySelector('#form-update-rule');
  const label = document.querySelector('#form-update-rule-label');
  const help = document.querySelector('#update-rule-help');
  const meta = {...updateRuleMeta(), intervalDays:Number(ruleInput?.dataset.intervalDays) || 1, customInterval:Number(ruleInput?.dataset.customInterval) || 1, customUnit:ruleInput?.dataset.customUnit || 'day', customLabel:ruleInput?.dataset.customLabel || ''};
  if (label) label.textContent = updateRuleLabel(rule, dateInput?.value, meta);
  if (help) help.textContent = updateRuleHelp(rule);
}
function scheduleRuleOptions(rule, dateValue, meta={}) {
  const options = ['once','daily','weekdays','weekly','monthly','monthlyNth','monthEnd','yearly','lunarYearly','custom'];
  return options.map(type => `<button class="schedule-option ${rule === type ? 'active' : ''}" type="button" data-action="select-update-rule" data-rule="${type}"><span>${updateRuleLabel(type, dateValue, meta)}</span><i class="schedule-radio" aria-hidden="true"></i></button>`).join('');
}
function customSchedulePanel(rule={}) {
  const unit = rule.customUnit || 'year';
  const interval = Number(rule.customInterval) || 1;
  return `<section class="schedule-picker-panel custom-schedule-panel" id="custom-schedule-panel" data-action="stop-update-rule-picker" hidden><div class="custom-schedule-header"><button type="button" class="custom-back-btn" data-action="back-update-rule-picker" aria-label="返回更新时间选择">‹</button><h3>自定义</h3></div><p class="custom-schedule-caption">日程将按自定义频率重复</p><div class="custom-setting-list"><label class="custom-setting-row"><span>频率</span><span class="custom-setting-value"><select id="custom-frequency"><option value="day" ${unit==='day'?'selected':''}>天</option><option value="week" ${unit==='week'?'selected':''}>周</option><option value="month" ${unit==='month'?'selected':''}>月</option><option value="year" ${unit==='year'?'selected':''}>年</option></select><b>›</b></span></label><label class="custom-setting-row"><span>每</span><span class="custom-setting-value"><input id="custom-interval" type="number" min="1" step="1" value="${interval}" /><em id="custom-interval-unit">${customUnitLabel(unit)}</em><b>›</b></span></label></div><button class="primary-btn custom-save-btn" type="button" data-action="save-custom-schedule">完成</button></section>`;
}
function scheduleDates(work) {
  if (!work.nextUpdate) return [];
  const rawRule = work.updateRule || {type:'once'};
  const rule = typeof rawRule === 'string' ? {type:rawRule} : rawRule;
  const type = rule.type || 'once';
  const start = parseISODate(work.nextUpdate);
  if (Number.isNaN(start.getTime())) return [];
  const dates = [];
  const horizon = type === 'once' ? 1 : 366;
  const weekday = Number(rule.weekday ?? start.getDay());
  const monthday = Number(rule.monthday ?? start.getDate());
  const nth = Number(rule.nth ?? Math.ceil(start.getDate() / 7));
  const intervalDays = Math.max(1, Number(rule.intervalDays) || 1);
  const customInterval = Math.max(1, Number(rule.customInterval) || 1);
  const customUnit = rule.customUnit || 'day';
  for (let offset=0; offset<horizon; offset += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + offset);
    const monthDiff = (date.getFullYear() - start.getFullYear()) * 12 + date.getMonth() - start.getMonth();
    const yearDiff = date.getFullYear() - start.getFullYear();
    const customMatch = customUnit === 'day' ? offset % customInterval === 0 : customUnit === 'week' ? date.getDay() === start.getDay() && Math.floor(offset / 7) % customInterval === 0 : customUnit === 'month' ? date.getDate() === start.getDate() && monthDiff % customInterval === 0 : date.getMonth() === start.getMonth() && date.getDate() === start.getDate() && yearDiff % customInterval === 0;
    const matches = type === 'once' || (type === 'daily') || (type === 'weekdays' && date.getDay() >= 1 && date.getDay() <= 5) || (type === 'weekly' && date.getDay() === weekday) || (type === 'monthly' && date.getDate() === monthday) || (type === 'monthlyNth' && date.getDay() === weekday && Math.ceil(date.getDate() / 7) === nth) || (type === 'monthEnd' && new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate() === date.getDate()) || (type === 'yearly' && date.getMonth() === start.getMonth() && date.getDate() === start.getDate()) || (type === 'lunarYearly' && date.getMonth() === start.getMonth() && date.getDate() === start.getDate()) || (type === 'custom' && customMatch);
    if (matches) dates.push({date: localISO(date), workId: work.id, label: work.updateLabel || '更新', rule: type});
  }
  return dates;
}
function syncWorkSchedules(work) {
  // Keep manually added calendar entries. Only recurring entries generated from
  // the work's update rule should be rebuilt when the work is edited.
  state.schedules = (state.schedules || []).filter(schedule => schedule.workId !== work.id || !schedule.rule);
  state.schedules.push(...scheduleDates(work));
}
function cliffAssetProxyUrl(value) {
  const normalized = normalizeExternalUrl(value);
  if (!normalized) return '';
  try {
    const url = new URL(normalized);
    if (url.hostname === 'watchcliff.com' && url.pathname.startsWith('/api/assets/')) return `https://images.weserv.nl/?url=${encodeURIComponent(normalized)}`;
  } catch {}
  return normalized;
}
function displayCoverUrl(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (/^data:image\//i.test(raw)) return raw;
  return cliffAssetProxyUrl(raw);
}
function cover(work, cls='') { const imageUrl = displayCoverUrl(work.coverImage); const image = imageUrl ? `<img class="cover-image" src="${escapeAttr(imageUrl)}" alt="${escapeAttr(work.title || '作品封面')}" />` : ''; const label = escapeHtml(work.coverText || work.title || ''); return `<div class="cover ${work.cover || 'cover-ocean'} ${imageUrl ? 'has-image' : ''} ${cls}">${image}<span title="${escapeAttr(work.title || '')}">${label}</span></div>`; }
function compressImageFile(file, maxDimension=1200, quality=.78) { return new Promise((resolve, reject) => { const reader=new FileReader(); reader.onerror=reject; reader.onload=() => { const image=new Image(); image.onerror=reject; image.onload=() => { const scale=Math.min(1, maxDimension / Math.max(image.naturalWidth || image.width, image.naturalHeight || image.height)); const canvas=document.createElement('canvas'); canvas.width=Math.max(1, Math.round((image.naturalWidth || image.width) * scale)); canvas.height=Math.max(1, Math.round((image.naturalHeight || image.height) * scale)); const context=canvas.getContext('2d'); if(!context) { resolve(reader.result); return; } context.drawImage(image, 0, 0, canvas.width, canvas.height); canvas.toBlob(blob => { if(!blob) { resolve(reader.result); return; } const output=new FileReader(); output.onerror=reject; output.onload=() => resolve(output.result); output.readAsDataURL(blob); }, 'image/jpeg', quality); }; image.src=reader.result; }; reader.readAsDataURL(file); }); }
function normalizeExternalUrl(value) { const raw=String(value || '').trim(); if(!raw) return ''; try { const url=new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`); return ['http:','https:'].includes(url.protocol) ? url.href : ''; } catch { return ''; } }

function renderNav() {
  const html = navItems.map(item => `<button class="nav-item ${currentView === item.id || ((currentView === 'lists' && item.id === 'settings') || (currentView === 'monitor' && item.id === 'home')) ? 'active' : ''}" type="button" data-nav="${item.id}">${icon(item.icon)}<span>${item.label}</span>${item.id === 'library' ? `<span class="nav-count">${state.works.length}</span>` : ''}</button>`).join('');
  document.querySelector('#side-nav').innerHTML = html;
  document.querySelector('#bottom-nav').innerHTML = html;
}

function syncFloatingAction() {
  const button = document.querySelector('.floating-add');
  if (!button) return;
  const isCalendar = currentView === 'calendar';
  const isHiddenView = currentView === 'stats' || currentView === 'settings' || currentView === 'lists' || currentView === 'monitor';
  button.hidden = isHiddenView;
  button.dataset.action = isCalendar ? 'quick-update' : 'add-work';
  button.setAttribute('aria-label', isCalendar ? '快速添加更新' : '新建作品');
  button.innerHTML = '<span class="icon" data-icon="plus"></span>';
  button.classList.toggle('floating-today-btn', false);
  button.classList.toggle('floating-quick-add', isCalendar);
}

function syncContextActions() {
  const context = document.querySelector('#context-actions');
  const isLists = currentView === 'lists';
  if (!context) return;
  context.hidden = !isLists;
  context.innerHTML = isLists ? listsContextActions : '';
  if (isLists) hydrateIcons(context);
  document.querySelector('.topbar')?.classList.toggle('has-context-actions', isLists);
}

function syncHomeCompactAction() {
  const area = document.querySelector('#home-top-actions');
  const button = area?.querySelector('[data-action="toggle-home-compact"]');
  if (!area || !button) return;
  const isHome = currentView === 'home';
  area.hidden = !isHome;
  button.classList.toggle('active', homeCompactMode);
  button.setAttribute('aria-pressed', String(homeCompactMode));
  button.setAttribute('aria-label', homeCompactMode ? '切换标准模式' : '切换简洁模式');
  button.title = homeCompactMode ? '切换标准模式' : '切换简洁模式';
}

function render() {
  renderNav();
  syncFloatingAction();
  syncQuickRecordSetting();
  syncContextActions();
  syncHomeCompactAction();
  document.querySelectorAll('.page').forEach(page => page.classList.toggle('is-active', page.dataset.page === currentView));
  document.querySelector('#page-title').textContent = navItems.find(n => n.id === currentView)?.label || (currentView === 'lists' ? '我的清单' : currentView === 'monitor' ? '监测看板' : '首页');
  if (currentView === 'home') renderHome();
  if (currentView === 'library') renderLibrary();
  if (currentView === 'calendar') renderCalendar();
  if (currentView === 'stats') renderStats();
  if (currentView === 'lists') renderListsIndex();
  if (currentView === 'monitor') renderMonitor();
  hydrateIcons();
}

function renderHome() {
  renderHomeCalendar();
  renderHomeMonitor();
  const watching = state.works.filter(w => w.status === 'watching');
  const list = watching.slice().sort((a,b) => (b.lastWatched || '').localeCompare(a.lastWatched || ''));
  document.querySelector('#continue-grid').innerHTML = list.length ? list.map(workCard).join('') : `<div class="empty-state">还没有正在观看的作品。<br><button class="text-btn" data-action="add-work">添加第一部作品 →</button></div>`;
  renderRecentTimeline();
}

function renderHomeCalendar() {
  const focus = parseISODate(todayISO());
  focus.setDate(focus.getDate() + homeCalendarOffset * 7);
  const start = new Date(focus);
  start.setDate(focus.getDate() - focus.getDay());
  const weekdays = ['日','一','二','三','四','五','六'];
  const eventsByDate = {};
  (state.schedules || []).forEach(schedule => {
    (eventsByDate[schedule.date] ||= []).push({work: getWork(schedule.workId), title: scheduleTitle(schedule), label: schedule.label, scheduleId: schedule.id, scheduleIndex: state.schedules.indexOf(schedule), source: schedule.source});
  });
  document.querySelector('#home-calendar-year').textContent = focus.getFullYear();
  document.querySelector('#home-calendar-month').textContent = String(focus.getMonth() + 1).padStart(2, '0');
  document.querySelector('#home-week').innerHTML = Array.from({length: 7}, (_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    const iso = localISO(day);
    const events = eventsByDate[iso] || [];
    const visible = events.slice(0, 3).map((event, eventIndex) => event.source === 'monitor'
      ? `<span class="home-event-chip ${eventIndex % 2 ? 'alt' : ''}" data-action="open-monitor" title="${escapeAttr(event.title)} · ${escapeAttr(event.label)}">${escapeHtml(event.title)}</span>`
      : `<span class="home-event-chip ${eventIndex % 2 ? 'alt' : ''}" data-action="edit-schedule" data-schedule-id="${escapeAttr(event.scheduleId || '')}" data-schedule-index="${event.scheduleIndex}" title="点击编辑：${escapeAttr(event.title)} · ${escapeAttr(event.label)}">${escapeHtml(event.title)}</span>`).join('');
    const more = events.length > 3 ? `<span class="home-event-more">还有 ${events.length - 3} 条</span>` : '';
    return `<div class="home-day ${iso === todayISO() ? 'current' : ''}"><span class="weekday">${weekdays[index]}</span><span class="day-number">${day.getDate()}</span><div class="home-day-events">${visible}${more}</div></div>`;
  }).join('');
}

function workCard(work) {
  if (homeCompactMode) {
    const ratingLabel = Number(work.rating) > 0 ? `★ ${Number(work.rating).toFixed(1)}` : '未评分';
    return `<article class="continue-card continue-card-compact" data-work-id="${work.id}" data-action="open-detail" data-id="${work.id}" tabindex="0" role="button" aria-label="打开${work.title}详情"><div class="compact-card-main"><h3>${work.title}</h3><div class="work-meta">${work.creator || '作者'}·${work.platform || '平台'}</div></div><div class="compact-card-side"><span class="compact-rating">${ratingLabel}</span><button class="compact-episode" type="button" data-action="advance" data-id="${work.id}" aria-label="${work.title}增加一集">${Number(work.watchedEpisodes) || 0}</button></div></article>`;
  }
  return `<article class="continue-card" data-work-id="${work.id}" data-action="open-detail" data-id="${work.id}" tabindex="0" role="button" aria-label="打开${work.title}详情">${cover(work)}<div class="continue-body"><div class="work-title-row"><div><h3>${work.title}</h3><div class="work-meta">${work.creator || '作者'}·${work.platform || '平台'}</div></div><div class="rating-picker" role="group" aria-label="${work.title}评分">${[1,2,3,4,5].map(index => `<button class="rating-star ${ratingStarClass(work.rating, index)}" type="button" data-action="rate-work" data-id="${work.id}" data-rating="${index}" aria-label="${index}星，点击左半为半星" title="点击左半为${index - .5}分，右半为${index}分">★</button>`).join('')}</div></div><div class="progress-row"><div class="progress-wrap"><div class="progress-info"><span>第 ${work.watchedEpisodes} / ${work.totalEpisodes || '?'} 集</span><span>${progress(work)}%</span></div><div class="progress-track"><div class="progress-bar" style="width:${progress(work)}%"></div></div></div><div class="episode-stepper" role="group" aria-label="调整${work.title}进度"><button type="button" data-action="decrement" data-id="${work.id}" aria-label="减少一集">−</button><button type="button" data-action="advance" data-id="${work.id}" aria-label="增加一集">＋</button></div></div></div></article>`;
}

function ratingStarClass(rating, index) {
  if ((rating || 0) >= index) return 'is-full';
  if ((rating || 0) >= index - 0.5) return 'is-half';
  return '';
}

function renderLibrary() {
  const statuses = ['all','watching','want','done','paused','dropped'];
  const searchInput = document.querySelector('#library-search');
  if (searchInput && searchInput.value !== libraryQuery) searchInput.value = libraryQuery;
  document.querySelector('#status-filter').innerHTML = statuses.map(s => `<button class="${libraryStatus === s ? 'active' : ''}" type="button" data-status="${s}">${statusLabel(s)} ${s === 'all' ? state.works.length : state.works.filter(w=>w.status===s).length}</button>`).join('');
  const platforms = [...new Set(state.works.map(w=>w.platform).filter(Boolean))];
  const platformSelect = document.querySelector('#platform-filter');
  const selected = platformSelect.value;
  platformSelect.innerHTML = `<option value="all">全部平台</option>${platforms.map(p=>`<option value="${p}">${p}</option>`).join('')}`;
  platformSelect.value = platforms.includes(selected) ? selected : 'all';
  let works = state.works.filter(w => libraryStatus === 'all' || w.status === libraryStatus);
  const q = libraryQuery.trim().toLowerCase();
  if (q) works = works.filter(w => [w.title,w.creator,w.platform,...(w.tags||[])].join(' ').toLowerCase().includes(q));
  if (platformSelect.value !== 'all') works = works.filter(w=>w.platform===platformSelect.value);
  const sort = document.querySelector('#sort-filter').value;
  works.sort((a,b) => sort === 'rating' ? (b.rating||0)-(a.rating||0) : sort === 'title' ? a.title.localeCompare(b.title,'zh') : sort === 'progress' ? progress(b)-progress(a) : (b.lastWatched||'').localeCompare(a.lastWatched||''));
  const grid = document.querySelector('#library-grid');
  grid.classList.toggle('list-view', libraryViewMode === 'list');
  grid.classList.toggle('compact-view', libraryViewMode === 'compact');
  const viewMeta = {cover:['layout-grid','封面'], list:['library','列表'], compact:['layout-list','简洁']}[libraryViewMode] || ['layout-grid','封面'];
  document.querySelector('#view-toggle').innerHTML = `${icon(viewMeta[0])}<span>${viewMeta[1]}</span>`;
  document.querySelector('#view-toggle').setAttribute('aria-label', `当前${viewMeta[1]}模式，点击切换`);
  grid.innerHTML = works.length ? works.map(libraryCard).join('') : `<div class="empty-state">没有找到匹配的作品。<br><button class="text-btn" data-action="clear-filter">清除筛选</button></div>`;
}

function libraryCard(work) {
  const coverMode = libraryViewMode === 'cover';
  const cardAction = ` data-action="open-detail" data-id="${escapeAttr(work.id)}" tabindex="0" role="button" aria-label="打开${escapeAttr(work.title)}详情"`;
  const quickActions = '';
  if (libraryViewMode === 'compact') {
    const tags = (work.tags || []).slice(0, 4).map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('');
    const rating = [1, 2, 3, 4, 5].map(index => `<span class="compact-rating-star ${ratingStarClass(work.rating, index)}">★</span>`).join('');
    return `<article class="library-card compact-library-card"${cardAction} data-work-id="${escapeAttr(work.id)}"><div class="compact-library-top"><div class="compact-library-title-line"><h3>${escapeHtml(work.title)}</h3><span class="compact-library-episode" aria-label="当前第 ${Number(work.watchedEpisodes) || 0} 集">${Number(work.watchedEpisodes) || 0}</span></div><span class="status-badge ${statusClass(work.status)}">${statusLabel(work.status)}</span></div><div class="compact-library-bottom"><span class="meta">${escapeHtml(work.creator || '作者')}·${escapeHtml(work.platform || '平台')}</span><span class="compact-library-rating" aria-label="${Number(work.rating) > 0 ? `评分 ${Number(work.rating).toFixed(1)} 分` : '未评分'}">${rating}</span></div>${tags ? `<div class="compact-library-tags">${tags}</div>` : ''}</article>`;
  }
  const titleSide = `<span class="status-badge ${statusClass(work.status)}">${statusLabel(work.status)}</span>`;
  const coverMarkup = cover(work);
  const progressBlock = coverMode ? '' : `<div class="progress-wrap"><div class="progress-info"><span>${work.watchedEpisodes} / ${work.totalEpisodes || '?'} 集</span><span>${stars(work.rating)}</span></div><div class="progress-track"><div class="progress-bar" style="width:${progress(work)}%"></div></div></div>`;
  return `<article class="library-card"${cardAction} data-work-id="${escapeAttr(work.id)}">${coverMarkup}<div class="library-card-body"><div class="work-title-row"><div><h3>${escapeHtml(work.title)}</h3><span class="meta">${escapeHtml(work.creator || '作者')}·${escapeHtml(work.platform || '平台')}</span></div>${titleSide}</div><div class="tag-row">${(work.tags||[]).slice(0,3).map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>${progressBlock}${quickActions}</div></article>`;
}

function renderCalendar() {
  const y = calendarDate.getFullYear(); const m = calendarDate.getMonth();
  const selected = parseISODate(selectedCalendarDate);
  if (selected.getFullYear() !== y || selected.getMonth() !== m) selectedCalendarDate = localISO(new Date(y, m, 1));
  document.querySelector('#calendar-month').textContent = `${y}年 ${m+1}月`;
  document.querySelector('#calendar-caption').textContent = '更新安排与观看记录';
  const first = new Date(y,m,1); const start = new Date(y,m,1-first.getDay());
  const eventsByDate = {};
  state.schedules.forEach((s, scheduleIndex) => (eventsByDate[s.date] ||= []).push({label: `${scheduleTitle(s)} · ${s.label}`, type:'release', scheduleId:s.id, scheduleIndex, source:s.source}));
  state.events.forEach(e => (eventsByDate[e.date] ||= []).push({label: `${getWork(e.workId)?.title || ''} · ${episodeLabel(e)}`, type:'watch'}));
  const days = Array.from({length:42},(_,i)=>{ const d=new Date(start); d.setDate(start.getDate()+i); return d; });
  document.querySelector('#calendar-grid').innerHTML = days.map(d => { const iso=localISO(d); const inMonth=d.getMonth()===m; const events=eventsByDate[iso]||[]; const visible=events.slice(0,3).map(e=>e.type==='release' ? (e.source === 'monitor' ? `<span class="calendar-event" data-action="open-monitor" title="${escapeAttr(e.label)}">${escapeHtml(e.label)}</span>` : `<span class="calendar-event" data-action="edit-schedule" data-schedule-id="${escapeAttr(e.scheduleId || '')}" data-schedule-index="${e.scheduleIndex}" title="点击编辑：${escapeAttr(e.label)}">${escapeHtml(e.label)}</span>`) : `<span class="calendar-event watch" title="${escapeAttr(e.label)}">${escapeHtml(e.label)}</span>`).join(''); const more=events.length>3 ? `<span class="calendar-event-more">还有 ${events.length-3} 条</span>` : ''; return `<button class="calendar-day ${inMonth?'':'muted-day'} ${iso===todayISO()?'today':''} ${iso===selectedCalendarDate?'selected':''}" type="button" data-action="select-calendar-day" data-date="${iso}"><span class="day-number">${d.getDate()}</span>${visible}${more}</button>`; }).join('');
  document.querySelector('#calendar-legend').innerHTML = `<span><i class="legend-dot"></i>更新安排</span><span><i class="legend-dot watch"></i>观看记录</span>`;
  renderCalendarDayDetail();
}

function renderCalendarDayDetail() {
  const schedules = state.schedules.filter(schedule => schedule.date === selectedCalendarDate);
  const events = state.events.filter(event => event.date === selectedCalendarDate);
  const total = schedules.length + events.length;
  const title = document.querySelector('#selected-date-title');
  const count = document.querySelector('#selected-date-count');
  const detail = document.querySelector('#calendar-day-detail');
  if (!title || !count || !detail) return;
  title.textContent = dateLong(selectedCalendarDate);
  count.textContent = `${total} 件`;
  const scheduleItems = schedules.map(schedule => { const scheduleIndex = state.schedules.indexOf(schedule); const action = schedule.source === 'monitor' ? ' data-action="open-monitor"' : ` data-action="edit-schedule" data-schedule-id="${escapeAttr(schedule.id || '')}" data-schedule-index="${scheduleIndex}"`; return `<button class="calendar-detail-item release" type="button"${action}><span class="calendar-detail-mark">更新</span><div class="calendar-detail-main"><strong>${escapeHtml(scheduleTitle(schedule))}</strong><span>${escapeHtml(schedulePlatform(schedule))}${schedule.source === 'monitor' ? ' · 监测' : ''}</span></div><b>${escapeHtml(schedule.label || '更新')}</b></button>`; }).join('');
  const eventItems = events.map(event => { const work = getWork(event.workId); const action = work ? ` data-action="open-detail" data-id="${escapeAttr(work.id)}"` : ''; return `<button class="calendar-detail-item watch" type="button"${action}><span class="calendar-detail-mark">观看</span><div class="calendar-detail-main"><strong>${escapeHtml(work?.title || '已删除作品')}</strong><span>${escapeHtml(episodeLabel(event))}${event.comment ? ` · ${escapeHtml(event.comment)}` : ''}</span></div><b>${event.count || 0} 集</b></button>`; }).join('');
  detail.innerHTML = total ? `${scheduleItems}${eventItems}` : '<div class="calendar-detail-empty">当天没有更新安排或观看记录</div>';
}

function renderRecentTimeline() {
  const target = document.querySelector('#home-recent-timeline');
  if (!target) return;
  const events = state.events.slice().sort((a, b) => {
    const left = watchEventSortValue(a);
    const right = watchEventSortValue(b);
    return right.date.localeCompare(left.date) || right.createdAt - left.createdAt || right.episode - left.episode || String(b.id || '').localeCompare(String(a.id || ''));
  }).slice(0,4);
  target.innerHTML = events.map(e => { const w=getWork(e.workId); return `<div class="timeline-item"><div class="timeline-date">${dateLabel(e.date)}</div><div class="timeline-event"><strong>${escapeHtml(w?.title || '已删除作品')}</strong><span>${escapeHtml(episodeLabel(e))}${e.comment ? ` · ${escapeHtml(e.comment)}` : ''}</span></div></div>`; }).join('');
}

function renderStats() {
  const totalEpisodes = state.works.reduce((s,w)=>s+(w.watchedEpisodes||0),0);
  const completed = state.works.filter(w=>w.status==='done').length;
  const totalCost = state.works.reduce((sum, work) => sum + workCost(work), 0);
  document.querySelector('#stats-grid').innerHTML = [['blue','总作品',state.works.length,'部'],['mint','已完成',completed,'部'],['peach','观看集数',totalEpisodes,'集'],['yellow','总消费',`¥${formatPrice(totalCost)}`,'']].map(([tone,label,value,suffix])=>`<div class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ${tone}">${icon(tone==='blue'?'library':tone==='mint'?'check':tone==='peach'?'play':'stats')}</span></div><div class="stat-value">${value}<span class="stat-suffix">${suffix}</span></div></div>`).join('');
  const months = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  const values = months.map((_,i)=>state.events.filter(e=>parseISODate(e.date).getMonth()===i).reduce((s,e)=>s+e.count,0)); const max=Math.max(...values,1);
  document.querySelector('#watch-chart').innerHTML = values.map((v,i)=>`<div class="bar-group"><span class="bar-value">${v||''}</span><div class="bar ${i===10?'highlight':''}" style="height:${Math.max(8, v/max*150)}px"></div><span class="bar-month">${months[i]}</span></div>`).join('');
  const byPlatform = {}; state.works.forEach(w=>byPlatform[w.platform||'未设置']=(byPlatform[w.platform||'未设置']||0)+1); const rows=Object.entries(byPlatform).sort((a,b)=>b[1]-a[1]); const maxP=Math.max(...rows.map(r=>r[1]),1);
  document.querySelector('#platform-bars').innerHTML = rows.map(([p,v])=>`<div class="platform-row"><span>${p}</span><div class="platform-track"><div class="platform-fill" style="width:${v/maxP*100}%"></div></div><strong>${v}</strong></div>`).join('');
  const pricedWorks = state.works.filter(work => workCost(work) > 0).sort((a,b) => workCost(b) - workCost(a));
  const consumptionRows = pricedWorks.map(work => `<div class="consumption-row"><div><strong>${escapeHtml(work.title)}</strong><span>${workCostBasis(work)}</span></div><b>¥${formatPrice(workCost(work))}</b></div>`).join('');
  document.querySelector('#consumption-summary').innerHTML = `<div class="consumption-overview"><div><span>累计消费</span><strong>¥${formatPrice(totalCost)}</strong></div><div><span>已记录消费</span><strong>${pricedWorks.length}<small>部作品</small></strong></div></div>${consumptionRows || '<div class="consumption-empty">还没有填写作品价格。</div>'}`;
}

/* ---- 监测看板（CLIFF / NovelaPlay / YouTube） ---- */
let monitorChecking = false;
const MONITOR_CHECK_INTERVAL = 15 * 60 * 1000;

function monitorPlatformLabel(platform) { return platform === 'novelaplay' ? 'NovelaPlay' : platform === 'youtube' ? 'YouTube' : platform === 'hitwo' ? 'HiTwo' : 'CLIFF'; }
function monitorKey(platform, key) { return `${platform}:${key}`; }
function monitorHasNew(item) {
  if (item.platform === 'youtube') return Boolean(item.latestVideoId && item.seenVideoId && item.latestVideoId !== item.seenVideoId);
  return (Number(item.mainCount) || 0) > (Number(item.seenMain) || 0)
    || (Number(item.specialCount) || 0) > (Number(item.seenSpecial) || 0)
    || (Number(item.trailerCount) || 0) > (Number(item.seenTrailer) || 0);
}
function monitorNewSummary(item) {
  if (item.platform === 'youtube') return '有新视频';
  const parts = [];
  const main = (Number(item.mainCount) || 0) - (Number(item.seenMain) || 0);
  const special = (Number(item.specialCount) || 0) - (Number(item.seenSpecial) || 0);
  const trailer = (Number(item.trailerCount) || 0) - (Number(item.seenTrailer) || 0);
  if (main > 0) parts.push(`正片 +${main}`);
  if (special > 0) parts.push(`特别篇 +${special}`);
  if (trailer > 0) parts.push(`预告 +${trailer}`);
  return parts.join(' · ');
}
function monitorTimeLabel(value) {
  const d = new Date(value || '');
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getFullYear() === new Date().getFullYear() ? '' : `${d.getFullYear()}年`;
  return `${year}${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
function monitorCheckedLabel(item) {
  if (!item.lastCheckedAt) return item.lastError ? '检查失败' : '未检查';
  const label = monitorTimeLabel(item.lastCheckedAt);
  return item.lastError ? `${label} · 检查失败` : label;
}
function monitorUpdateInfo(item) {
  const platformAt = item.platformUpdatedAt || item.latestPublishedAt || '';
  if (monitorTimeLabel(platformAt)) return {at: platformAt, label: `平台更新 ${monitorTimeLabel(platformAt)}`};
  if (monitorTimeLabel(item.detectedUpdateAt)) return {at: item.detectedUpdateAt, label: `检测到更新 ${monitorTimeLabel(item.detectedUpdateAt)}`};
  return {at: '', label: '更新时间 暂无'};
}
function workMonitorRef(work) {
  const cliffSlug = cliffSlugFromUrl(work?.link);
  if (cliffSlug) return {platform: 'cliff', key: cliffSlug};
  const noveId = novelaplayIdFromUrl(work?.link);
  if (noveId) return {platform: 'novelaplay', key: noveId};
  const hitwoId = hitwoIdFromUrl(work?.link);
  if (hitwoId) return {platform: 'hitwo', key: hitwoId};
  return null;
}
function findLibraryWorkForMonitor(item) {
  return state.works.find(work => {
    const ref = workMonitorRef(work);
    return ref && ref.platform === item.platform && ref.key === item.key;
  }) || null;
}
function syncMonitorToLibrary(item) {
  const work = findLibraryWorkForMonitor(item);
  if (!work) return false;
  let changed = false;
  const main = Number(item.mainCount) || 0;
  if (main > 0 && Number(work.totalEpisodes) !== main) { work.totalEpisodes = main; changed = true; }
  if (!work.coverImage && item.coverImage) { work.coverImage = item.coverImage; changed = true; }
  return changed;
}

function parseCliffDetail(payload, slug) {
  const source = payload?.data?.work;
  if (!source) throw new Error('作品不存在');
  const episodes = Array.isArray(payload?.data?.episodes) ? payload.data.episodes : [];
  const main = episodes.filter(episode => Number(episode.number) > 0).sort((a, b) => Number(a.number) - Number(b.number));
  const trailers = episodes.filter(episode => Number(episode.number) === 0);
  const specials = Array.isArray(payload?.data?.specials) ? payload.data.specials : [];
  const specialTrailers = specials.filter(item => /预告|trailer/i.test(String(item.title || '')));
  const realSpecials = specials.filter(item => !/预告|trailer/i.test(String(item.title || '')));
  const latest = main[main.length - 1];
  const publishedTimes = [...episodes, ...specials].map(item => item.publishedAt || item.releaseAt || '').filter(value => !Number.isNaN(Date.parse(value))).sort();
  const latestPublishedAt = publishedTimes[publishedTimes.length - 1] || '';
  const platformUpdatedAt = !Number.isNaN(Date.parse(payload?.data?.updatedAt || '')) ? payload.data.updatedAt : latestPublishedAt;
  return {
    platform: 'cliff',
    key: String(source.slug || slug),
    title: String(source.title || '未命名作品'),
    creator: String(payload?.data?.creator?.name || ''),
    coverImage: cliffUrl(source.posterUrl),
    link: `${CLIFF_ORIGIN}/zh-Hans/work/${encodeURIComponent(source.slug || slug)}`,
    mainCount: main.length || Math.max(0, Number(source.episodeCount) || 0),
    specialCount: realSpecials.length,
    trailerCount: trailers.length + specialTrailers.length,
    latestTitle: latest ? String(latest.title || '') : '',
    latestPublishedAt,
    platformUpdatedAt,
    latestSpecialTitle: String(realSpecials[realSpecials.length - 1]?.title || specialTrailers[specialTrailers.length - 1]?.title || trailers[trailers.length - 1]?.title || ''),
    tags: [...new Set([...(Array.isArray(source.tags) ? source.tags : []), ...(Array.isArray(source.genres) ? source.genres : [])].map(tag => String(tag).trim()).filter(Boolean))]
  };
}
async function fetchCliffDetail(slug) {
  const payload = await fetchCliffJson(`${CLIFF_API_BASE}/works/${encodeURIComponent(slug)}?locale=zh-Hans`);
  return parseCliffDetail(payload, slug);
}

function decodeHtmlEntities(text) {
  const el = document.createElement('textarea');
  el.innerHTML = String(text || '');
  return el.value;
}
function parseNovelaplayDetail(html, id) {
  const raw = String(html || '');
  let title = '', coverImage = '', tags = [];
  const ldMatch = raw.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (ldMatch) {
    try {
      const graph = JSON.parse(decodeHtmlEntities(ldMatch[1]))?.['@graph'] || [];
      const series = graph.find(item => item['@type'] === 'TVSeries') || {};
      title = String(series.name || '');
      coverImage = String(series.image || '');
      tags = Array.isArray(series.genre) ? series.genre.map(String) : [];
    } catch {}
  }
  const text = decodeHtmlEntities(raw.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, '\n'));
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  if (!title) title = lines.find(line => line && !/NovelaPlay|首页|发现|片单/.test(line)) || '';
  const mainTitles = new Map();
  let specialCount = 0, trailerCount = 0, latestSpecialTitle = '';
  lines.forEach((line, index) => {
    const mainMatch = line.match(/^第\s*(\d+)\s*集$/);
    if (mainMatch) {
      const number = Number(mainMatch[1]);
      const next = lines[index + 1] || '';
      if (!mainTitles.has(number)) mainTitles.set(number, next && !/^(免费|第\s*\d+\s*集|特别篇|预告|首页)$/.test(next) && !/^\d+:\d+$/.test(next) ? next : `第${number}集`);
      return;
    }
    if (/^特别篇(\s*\d+)?$/.test(line)) { specialCount += 1; latestSpecialTitle = lines[index + 1] || line; }
    else if (line === '预告') { trailerCount += 1; if (!latestSpecialTitle) latestSpecialTitle = lines[index + 1] || line; }
  });
  if (!title || (!mainTitles.size && !specialCount && !trailerCount)) throw new Error('作品不存在或页面结构变化');
  const latestNumber = mainTitles.size ? Math.max(...mainTitles.keys()) : 0;
  return {
    platform: 'novelaplay',
    key: String(id),
    title,
    creator: '',
    coverImage,
    link: `${NOVELAPLAY_ORIGIN}/zh/series/${encodeURIComponent(id)}`,
    mainCount: mainTitles.size,
    specialCount,
    trailerCount,
    latestTitle: latestNumber ? mainTitles.get(latestNumber) : '',
    latestPublishedAt: '',
    platformUpdatedAt: '',
    latestSpecialTitle,
    tags
  };
}
async function fetchNovelaplayDetail(id) {
  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  const url = isLocal ? `${NOVELAPLAY_LOCAL_PROXY}/series/${encodeURIComponent(id)}` : `${NOVELAPLAY_REMOTE_PROXY}/series/${encodeURIComponent(id)}`;
  const response = await fetch(url, {headers: {Accept: 'text/html'}, credentials: 'omit'});
  if (!response.ok) throw new Error(`NovelaPlay 请求失败（${response.status}）`);
  return parseNovelaplayDetail(await response.text(), id);
}
function hitwoIdFromUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    if (url.hostname !== 'xkhuyu.top' && !url.hostname.endsWith('.xkhuyu.top') && url.hostname !== 'starry.wang' && !url.hostname.endsWith('.starry.wang')) return '';
    const match = url.pathname.match(/\/dramas\/(\d+)/i);
    return match ? match[1] : '';
  } catch { return ''; }
}
function parseHitwoDetail(html, id) {
  const raw = String(html || '');
  let title = '', coverImage = '', tags = [], total = 0;
  const ldMatch = raw.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (ldMatch) {
    try {
      const parsed = JSON.parse(decodeHtmlEntities(ldMatch[1]));
      const list = Array.isArray(parsed) ? parsed : (parsed?.['@graph'] || [parsed]);
      const series = list.find(item => item['@type'] === 'TVSeries') || {};
      title = String(series.name || '');
      coverImage = String(series.image || '');
      tags = Array.isArray(series.genre) ? [...new Set(series.genre.map(String))] : [];
      total = Math.max(0, Number(series.numberOfEpisodes) || 0);
    } catch {}
  }
  if (!title) {
    const h1 = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (h1) title = decodeHtmlEntities(h1[1].replace(/<[^>]+>/g, '')).trim();
  }
  if (!coverImage) {
    const og = raw.match(/property="og:image"[^>]*content="([^"]+)"/i);
    if (og) coverImage = decodeHtmlEntities(og[1]);
  }
  let creator = '';
  const chips = raw.match(/<div class="chips">([\s\S]*?)<\/div>/i);
  if (chips) {
    const spans = [...chips[1].matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi)].map(m => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '')).trim()).filter(Boolean);
    creator = spans.find(text => !/^\d+\s*集$/.test(text)) || '';
  }
  let mainCount = 0, specialCount = 0, trailerCount = 0, latestTitle = '', latestSpecialTitle = '';
  const eps = raw.match(/<ul class="eps">([\s\S]*?)<\/ul>/i);
  if (eps) {
    const items = [...eps[1].matchAll(/<b[^>]*>([\s\S]*?)<\/b>/gi)].map(m => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '')).trim()).filter(Boolean);
    items.forEach(text => {
      const name = text.replace(/^第\s*0*\d+\s*集\s*/, '').trim();
      if (/预告|trailer/i.test(text)) { trailerCount += 1; latestSpecialTitle = text; }
      else if (/特别篇|番外|花絮|彩蛋/.test(text)) { specialCount += 1; latestSpecialTitle = text; }
      else { mainCount += 1; latestTitle = name && !/^\d+$/.test(name) ? text : text; }
    });
  }
  if (!mainCount && !specialCount && !trailerCount && total) mainCount = total;
  if (!title || (!mainCount && !specialCount && !trailerCount)) throw new Error('作品不存在或页面结构变化');
  return {
    platform: 'hitwo',
    key: String(id),
    title,
    creator,
    coverImage,
    link: `${HITWO_ORIGIN}/dramas/${encodeURIComponent(id)}/`,
    mainCount,
    specialCount,
    trailerCount,
    latestTitle,
    latestPublishedAt: '',
    platformUpdatedAt: '',
    latestSpecialTitle,
    tags
  };
}
async function fetchHitwoDetail(id) {
  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  const url = isLocal ? `${HITWO_LOCAL_PROXY}/dramas/${encodeURIComponent(id)}/` : `${HITWO_REMOTE_PROXY}/dramas/${encodeURIComponent(id)}/`;
  const response = await fetch(url, {headers: {Accept: 'text/html'}, credentials: 'omit'});
  if (!response.ok) throw new Error(`HiTwo 请求失败（${response.status}）`);
  return parseHitwoDetail(await response.text(), id);
}

function isHitwoInviteUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    return (url.hostname === 'xkhuyu.top' || url.hostname.endsWith('.xkhuyu.top')) && /^\/invite\//i.test(url.pathname);
  } catch { return false; }
}
function handleHitwoUrl(value, mode = 'import') {
  if (isHitwoInviteUrl(value)) {
    const message = '这是 HiTwo App 分享邀请链接，无法解析作品，请改搜剧名或粘贴官网详情链接（xkhuyu.top/dramas/...）。';
    const resultRoot = document.querySelector('#cliff-import-results');
    if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], message, 'hitwo', mode);
    toast('邀请链接无法解析，请改搜剧名');
    return;
  }
  const id = hitwoIdFromUrl(value);
  if (mode === 'monitor') addMonitor('hitwo', id); else importHitwoWork(id);
}
const hitwoCatalogCache = {pages: new Map(), totalPages: 0};
function parseHitwoCatalog(html) {
  const raw = String(html || '');
  const items = [];
  const seen = new Set();
  const pattern = /<a class="card" href="\/dramas\/(\d+)\/">[\s\S]*?<img[^>]+src="([^"]+)"[^>]*>[\s\S]*?<div class="t">([\s\S]*?)<\/div>\s*<div class="m">([\s\S]*?)<\/div>/gi;
  let match;
  while ((match = pattern.exec(raw))) {
    const id = match[1];
    if (seen.has(id)) continue;
    seen.add(id);
    const meta = decodeHtmlEntities(match[4].replace(/<[^>]+>/g, '')).trim();
    const tags = meta.split('·')[0].split(/[,，、]/).map(tag => tag.trim()).filter(Boolean);
    items.push({id, title: decodeHtmlEntities(match[3].replace(/<[^>]+>/g, '')).trim(), creator: '', episodeCount: 0, coverImage: decodeHtmlEntities(match[2]), tags});
  }
  const pageNumbers = [...raw.matchAll(/\/dramas\/page\/(\d+)\//g)].map(m => Number(m[1]));
  return {items, totalPages: pageNumbers.length ? Math.max(...pageNumbers) : 0};
}
async function fetchHitwoCatalogPage(page) {
  if (hitwoCatalogCache.pages.has(page)) return hitwoCatalogCache.pages.get(page);
  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  const path = page <= 1 ? '/dramas/' : `/dramas/page/${page}/`;
  const url = isLocal ? `${HITWO_LOCAL_PROXY}${path}` : `${HITWO_REMOTE_PROXY}${path}`;
  const response = await fetch(url, {headers: {Accept: 'text/html'}, credentials: 'omit'});
  if (!response.ok) throw new Error(`HiTwo 请求失败（${response.status}）`);
  const parsed = parseHitwoCatalog(await response.text());
  if (parsed.totalPages) hitwoCatalogCache.totalPages = Math.max(hitwoCatalogCache.totalPages, parsed.totalPages);
  hitwoCatalogCache.pages.set(page, parsed.items);
  return parsed.items;
}
function normalizeHitwoTitle(value) {
  return String(value || '').replace(/[《》\s·・:：\-—_]/g, '').toLowerCase();
}
async function searchHitwoWorks(query, mode = 'import') {
  const results = document.querySelector('#cliff-import-results');
  if (!results) return;
  const text = String(query || '').trim();
  if (!text) { results.innerHTML = platformImportMarkup([], '', 'hitwo', mode); return; }
  const needle = normalizeHitwoTitle(text);
  const found = [];
  const foundIds = new Set();
  let totalPages = hitwoCatalogCache.totalPages || 31;
  let scanned = 0;
  let failures = 0;
  results.innerHTML = platformImportMarkup([], '正在搜索 HiTwo…', 'hitwo', mode);
  for (let page = 1; page <= totalPages && found.length < 20; page += 1) {
    let items = [];
    try {
      try { items = await fetchHitwoCatalogPage(page); }
      catch { items = await fetchHitwoCatalogPage(page); }
    } catch (error) {
      failures += 1;
      console.error(error);
      if (failures >= 3 && !found.length) break;
      continue;
    }
    totalPages = hitwoCatalogCache.totalPages || totalPages;
    scanned = page;
    items.forEach(item => {
      if (!foundIds.has(item.id) && normalizeHitwoTitle(item.title).includes(needle)) {
        foundIds.add(item.id);
        found.push(item);
      }
    });
    if (document.querySelector('#cliff-import-results') !== results) return;
    results.innerHTML = found.length
      ? platformImportMarkup(found.slice(0, 20), '', 'hitwo', mode) + `<div class="cliff-import-message">已扫描 ${scanned}/${totalPages} 页，找到 ${found.length} 部${scanned < totalPages ? '，继续扫描中…' : ''}</div>`
      : platformImportMarkup([], `正在搜索 HiTwo… 已扫描 ${scanned}/${totalPages} 页`, 'hitwo', mode);
  }
  if (document.querySelector('#cliff-import-results') !== results) return;
  if (found.length) {
    results.innerHTML = platformImportMarkup(found.slice(0, 20), '', 'hitwo', mode);
  } else if (failures && scanned < totalPages) {
    results.innerHTML = platformImportMarkup([], '暂时无法连接 HiTwo，请检查网络后重试，或直接粘贴官网详情链接。', 'hitwo', mode);
  } else {
    results.innerHTML = platformImportMarkup([], `官网目录里没有找到「${text}」。App 分享邀请链接无法解析，请确认剧名或粘贴官网详情链接。`, 'hitwo', mode);
  }
}
function parseNovelaplaySearch(text) {
  let content = String(text || '');
  try {
    const payload = JSON.parse(content);
    if (payload?.data?.content) content = String(payload.data.content);
  } catch {}
  const items = [];
  const seen = new Set();
  const pattern = /\[!\[Image \d+\]\(([^)]+)\)\s*#{1,6}\s*([^\]]+)\]\(https?:\/\/novelaplay\.app\/zh\/series\/([^)\s]+)\)/g;
  let match;
  while ((match = pattern.exec(content))) {
    const id = decodeURIComponent(match[3]);
    if (seen.has(id)) continue;
    seen.add(id);
    items.push({id, title: match[2].trim(), creator: '', episodeCount: 0, coverImage: match[1], tags: []});
  }
  if (!items.length) {
    const anchorPattern = /href="\/zh\/series\/([^"]+)"[\s\S]{0,600}?<img[^>]+src="([^"]+)"[^>]*>[\s\S]{0,300}?>([^<]{2,80})</g;
    while ((match = anchorPattern.exec(content))) {
      const id = decodeURIComponent(match[1]);
      if (seen.has(id)) continue;
      seen.add(id);
      items.push({id, title: decodeHtmlEntities(match[3]).trim(), creator: '', episodeCount: 0, coverImage: decodeHtmlEntities(match[2]), tags: []});
    }
  }
  return items;
}
async function searchNovelaplayCatalog(query) {
  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  const url = isLocal ? `${NOVELAPLAY_LOCAL_PROXY}/search?q=${encodeURIComponent(query)}` : `${NOVELAPLAY_SEARCH_PROXY}/search?q=${encodeURIComponent(query)}`;
  const response = await fetch(url, {headers: {Accept: 'application/json, text/plain'}, credentials: 'omit'});
  if (!response.ok) throw new Error(`NovelaPlay 请求失败（${response.status}）`);
  return parseNovelaplaySearch(await response.text());
}

function youtubeChannelIdFromText(text) {
  const raw = String(text || '');
  const patterns = [/"externalId"\s*:\s*"(UC[\w-]{22})"/, /"channelId"\s*:\s*"(UC[\w-]{22})"/, /youtube\.com\/channel\/(UC[\w-]{22})/, /rel="canonical"[^>]*href="[^"]*\/channel\/(UC[\w-]{22})/];
  for (const pattern of patterns) { const match = raw.match(pattern); if (match) return match[1]; }
  return '';
}
async function fetchYoutubeText(path) {
  const response = await fetch(`${YOUTUBE_API_BASE}${path}`, {headers: {Accept: 'text/html, application/atom+xml'}, credentials: 'omit'});
  if (!response.ok) throw new Error(`YouTube 请求失败（${response.status}）`);
  return response.text();
}
async function resolveYoutubeChannelId(value) {
  const raw = String(value || '').trim();
  if (/^UC[\w-]{22}$/.test(raw)) return raw;
  let url;
  try { url = new URL(raw); } catch { return ''; }
  const host = url.hostname.replace(/^www\.|^m\./, '');
  if (host === 'youtu.be') {
    const videoId = url.pathname.split('/').filter(Boolean)[0] || '';
    return videoId ? resolveYoutubeChannelId(`${YOUTUBE_ORIGIN}/watch?v=${encodeURIComponent(videoId)}`) : '';
  }
  if (host !== 'youtube.com' && !host.endsWith('.youtube.com')) return '';
  const channelMatch = url.pathname.match(/^\/channel\/(UC[\w-]{22})/);
  if (channelMatch) return channelMatch[1];
  const videoMatch = url.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]{6,})/) || (url.pathname === '/watch' && url.searchParams.get('v') ? [null, url.searchParams.get('v')] : null);
  if (videoMatch) {
    try {
      const response = await fetch(`${YOUTUBE_ORIGIN}/oembed?url=${encodeURIComponent(`${YOUTUBE_ORIGIN}/watch?v=${videoMatch[1]}`)}&format=json`, {headers: {Accept: 'application/json'}, credentials: 'omit'});
      if (response.ok) {
        const payload = await response.json();
        if (payload?.author_url) return resolveYoutubeChannelId(payload.author_url);
      }
    } catch {}
    return youtubeChannelIdFromText(await fetchYoutubeText(`/watch?v=${encodeURIComponent(videoMatch[1])}`));
  }
  if (/^\/(@[\w.-]+|c\/[^/]+|user\/[^/]+)/.test(url.pathname)) {
    return youtubeChannelIdFromText(await fetchYoutubeText(`${url.pathname}${url.search}`));
  }
  return '';
}
function parseYoutubeFeed(xml, channelId) {
  const raw = String(xml || '');
  const pick = (text, tag) => {
    const match = String(text).match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
    return match ? decodeHtmlEntities(match[1].replace(/<!\[CDATA\[|\]\]>/g, '')).trim() : '';
  };
  const head = raw.split('<entry>')[0] || '';
  const channelName = pick(head, 'title');
  const entries = raw.split('<entry>').slice(1).map(chunk => {
    const videoId = pick(chunk, 'yt:videoId');
    const linkMatch = chunk.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/);
    const thumbMatch = chunk.match(/<media:thumbnail[^>]*url="([^"]+)"/);
    return {
      videoId,
      title: pick(chunk, 'title'),
      publishedAt: pick(chunk, 'published'),
      link: linkMatch ? decodeHtmlEntities(linkMatch[1]) : (videoId ? `${YOUTUBE_ORIGIN}/watch?v=${videoId}` : ''),
      coverImage: thumbMatch ? decodeHtmlEntities(thumbMatch[1]) : ''
    };
  }).filter(entry => entry.videoId);
  if (!channelName && !entries.length) throw new Error('频道不存在或暂无视频');
  const latest = entries[0] || {};
  return {
    platform: 'youtube',
    key: String(channelId),
    title: channelName || 'YouTube 频道',
    creator: '',
    coverImage: latest.coverImage || '',
    link: `${YOUTUBE_ORIGIN}/channel/${encodeURIComponent(channelId)}`,
    mainCount: entries.length,
    specialCount: 0,
    trailerCount: 0,
    latestTitle: latest.title || '',
    latestVideoId: latest.videoId || '',
    latestVideoLink: latest.link || '',
    latestPublishedAt: latest.publishedAt || '',
    platformUpdatedAt: latest.publishedAt || '',
    latestSpecialTitle: '',
    tags: []
  };
}
async function fetchYoutubeDetail(value) {
  const channelId = await resolveYoutubeChannelId(value);
  if (!channelId) throw new Error('无法识别 YouTube 链接');
  return parseYoutubeFeed(await fetchYoutubeText(`/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`), channelId);
}

async function fetchMonitorDetail(platform, key) {
  return platform === 'youtube' ? fetchYoutubeDetail(key) : platform === 'novelaplay' ? fetchNovelaplayDetail(key) : platform === 'hitwo' ? fetchHitwoDetail(key) : fetchCliffDetail(key);
}

async function addMonitor(platform, key) {
  const normalized = String(key || '').trim();
  if (!normalized) { toast(platform === 'youtube' ? '无法识别 YouTube 链接' : platform === 'novelaplay' ? '无法识别 NovelaPlay 作品链接' : platform === 'hitwo' ? '无法识别 HiTwo 作品链接' : '无法识别 CLIFF 作品链接'); return; }
  state.monitors ||= [];
  if (platform !== 'youtube' && state.monitors.some(item => item.platform === platform && item.key === normalized)) { toast('已经在监测中了'); return; }
  const resultRoot = document.querySelector('#cliff-import-results');
  if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], platform === 'youtube' ? '正在读取频道信息…' : '正在读取作品信息…', platform, 'monitor');
  try {
    const detail = await fetchMonitorDetail(platform, normalized);
    if (state.monitors.some(item => item.platform === detail.platform && item.key === detail.key)) { toast('已经在监测中了'); if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '已经在监测中了。', platform, 'monitor'); return; }
    const now = new Date().toISOString();
    const item = {
      id: uid('monitor'), ...detail,
      seenMain: detail.mainCount, seenSpecial: detail.specialCount, seenTrailer: detail.trailerCount, seenVideoId: detail.latestVideoId || '',
      lastCheckedAt: now, lastError: '', addedAt: now, detectedUpdateAt: ''
    };
    state.monitors.unshift(item);
    syncMonitorToLibrary(item);
    saveData();
    closeModal();
    currentView = 'monitor';
    render();
    toast(`已加入监测：${item.title}`);
  } catch (error) {
    console.error(error);
    if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '读取失败，请确认链接有效或稍后重试。', platform, 'monitor');
    else toast('读取失败，请稍后重试');
  }
}


function scheduleTitle(schedule) { return getWork(schedule?.workId)?.title || schedule?.title || '未命名作品'; }
function schedulePlatform(schedule) { return getWork(schedule?.workId)?.platform || schedule?.platformLabel || '未设置平台'; }
function addMonitorCalendarEntry(item, detail, prev, now) {
  const isYoutube = item.platform === 'youtube';
  const dedupe = isYoutube
    ? `youtube:${item.key}:${detail.latestVideoId || ''}`
    : `${item.platform}:${item.key}:${detail.mainCount}:${detail.specialCount}:${detail.trailerCount}`;
  item.calendarLoggedKeys = Array.isArray(item.calendarLoggedKeys) ? item.calendarLoggedKeys : [];
  if (item.calendarLoggedKeys.includes(dedupe)) return false;
  state.schedules ||= [];
  if (state.schedules.some(schedule => schedule.monitorDedupe === dedupe)) { item.calendarLoggedKeys.push(dedupe); return false; }
  const at = detail.platformUpdatedAt || detail.latestPublishedAt || now;
  const dateObj = new Date(at);
  const date = Number.isNaN(dateObj.getTime()) ? todayISO() : localISO(dateObj);
  let label, episodes = [];
  if (isYoutube) {
    label = detail.latestTitle ? `新视频：${detail.latestTitle}` : '新视频';
  } else {
    const parts = [];
    if (detail.mainCount > prev.mainCount) { parts.push(detail.mainCount - prev.mainCount === 1 ? `更新第 ${detail.mainCount} 集` : `更新至第 ${detail.mainCount} 集`); episodes = [String(detail.mainCount)]; }
    if (detail.specialCount > prev.specialCount) parts.push(`特别篇 +${detail.specialCount - prev.specialCount}`);
    if (detail.trailerCount > prev.trailerCount) parts.push(`预告 +${detail.trailerCount - prev.trailerCount}`);
    label = parts.join(' · ') || `更新至第 ${detail.mainCount} 集`;
    if (detail.latestTitle && detail.mainCount > prev.mainCount) label += `《${detail.latestTitle}》`;
  }
  const work = findLibraryWorkForMonitor(item);
  state.schedules.push({
    id: uid('schedule'), date, workId: work?.id || '', episodes, label,
    source: 'monitor', monitorId: item.id, monitorDedupe: dedupe,
    title: item.title, platformLabel: monitorPlatformLabel(item.platform),
    link: isYoutube ? (detail.latestVideoLink || item.link) : item.link
  });
  item.calendarLoggedKeys.push(dedupe);
  return true;
}

async function checkMonitors({manual = false} = {}) {
  const items = state.monitors || [];
  if (!items.length || monitorChecking) return;
  monitorChecking = true;
  if (currentView === 'monitor') renderMonitor();
  let updated = 0, failed = 0;
  await Promise.all(items.map(async item => {
    try {
      const prev = {mainCount: Number(item.mainCount) || 0, specialCount: Number(item.specialCount) || 0, trailerCount: Number(item.trailerCount) || 0};
      const detail = await fetchMonitorDetail(item.platform, item.key);
      const isYoutube = item.platform === 'youtube';
      const hadNew = isYoutube ? Boolean(detail.latestVideoId && item.seenVideoId && detail.latestVideoId !== item.seenVideoId) : detail.mainCount > (Number(item.seenMain) || 0) || detail.specialCount > (Number(item.seenSpecial) || 0) || detail.trailerCount > (Number(item.seenTrailer) || 0);
      const countIncreased = isYoutube ? Boolean(detail.latestVideoId && item.latestVideoId && detail.latestVideoId !== item.latestVideoId) : detail.mainCount > (Number(item.mainCount) || 0) || detail.specialCount > (Number(item.specialCount) || 0) || detail.trailerCount > (Number(item.trailerCount) || 0);
      const now = new Date().toISOString();
      Object.assign(item, detail, {lastCheckedAt: now, lastError: ''});
      if (countIncreased) item.detectedUpdateAt = now;
      item.seenMain = Math.min(Number(item.seenMain) || 0, item.mainCount);
      item.seenSpecial = Math.min(Number(item.seenSpecial) || 0, item.specialCount);
      item.seenTrailer = Math.min(Number(item.seenTrailer) || 0, item.trailerCount);
      if (isYoutube && !item.seenVideoId) item.seenVideoId = item.latestVideoId || '';
      syncMonitorToLibrary(item);
      // 补记基准取「上次计数」与「已看计数」较小者：已有未看更新（如特别篇已增加但日历漏记）时，
      // 下一次检查仍能按未看差值补记到平台更新日期；去重键保证同一更新不重复、手动删后不重复加。
      const seenPrev = isYoutube ? prev : {
        mainCount: Math.min(prev.mainCount, Number(item.seenMain) || 0),
        specialCount: Math.min(prev.specialCount, Number(item.seenSpecial) || 0),
        trailerCount: Math.min(prev.trailerCount, Number(item.seenTrailer) || 0)
      };
      if (countIncreased || hadNew || monitorHasNew(item)) addMonitorCalendarEntry(item, detail, seenPrev, now);
      if (hadNew && monitorHasNew(item)) updated += 1;
    } catch (error) {
      console.error(error);
      item.lastError = '检查失败';
      failed += 1;
    }
  }));
  monitorChecking = false;
  saveData();
  render();
  if (updated) toast(`${updated} 部监测作品有更新`);
  else if (manual) toast(failed ? `检查完成，${failed} 部检查失败` : '检查完成，暂无更新');
}

function renderHomeMonitor() {
  const root = document.querySelector('#home-monitor-card');
  if (!root) return;
  const items = state.monitors || [];
  const news = items.filter(monitorHasNew);
  const failed = items.filter(item => item.lastError).length;
  const recentNews = news.slice().sort((a, b) => String(monitorUpdateInfo(b).at).localeCompare(String(monitorUpdateInfo(a).at)))[0];
  const recentLabel = recentNews ? monitorUpdateInfo(recentNews).label : '';
  const summary = !items.length ? '添加 CLIFF / NovelaPlay / YouTube / HiTwo'
    : news.length ? `${news.length} 部有更新：${news.slice(0, 2).map(item => item.title).join('、')}${news.length > 2 ? '…' : ''}${recentLabel && !recentLabel.endsWith('暂无') ? ` · ${recentLabel}` : ''}`
    : failed ? `${items.length} 部监测中 · ${failed} 部检查失败`
    : `${items.length} 部监测中 · 暂无新集`;
  root.innerHTML = `<button class="home-monitor-entry" type="button" data-action="open-monitor">
    <span class="home-monitor-icon">${icon('radar')}</span>
    <span class="home-monitor-copy"><strong>监测看板${news.length ? `<em class="monitor-new-badge">NEW ${news.length}</em>` : ''}</strong><small>${escapeHtml(summary)}</small></span>
    <span class="cliff-result-arrow">›</span>
  </button>`;
}

function monitorCard(item) {
  const isNew = monitorHasNew(item);
  const inLibrary = Boolean(findLibraryWorkForMonitor(item));
  const coverHtml = item.coverImage
    ? `<img class="monitor-cover" src="${escapeAttr(displayCoverUrl(item.coverImage))}" alt="" />`
    : `<div class="monitor-cover monitor-cover-empty">${escapeHtml((item.title || '剧').slice(0, 1))}</div>`;
  return `<article class="monitor-card ${isNew ? 'is-new' : ''}">
    ${coverHtml}
    <div class="monitor-card-main">
      <div class="monitor-card-title"><h3>${escapeHtml(item.title)}</h3>${isNew ? '<em class="monitor-new-badge">NEW</em>' : ''}</div>
      <div class="work-meta">${monitorPlatformLabel(item.platform)}${item.creator ? ` · ${escapeHtml(item.creator)}` : ''}${inLibrary ? ' · 作品库' : ''}</div>
      ${item.platform === 'youtube' ? '<div class="monitor-counts"><span>频道视频更新</span></div>' : `<div class="monitor-counts">
        <span>正片 <strong>${Number(item.mainCount) || 0}</strong> 集</span>
        <span>特别篇 <strong>${Number(item.specialCount) || 0}</strong></span>
        <span>预告 <strong>${Number(item.trailerCount) || 0}</strong></span>
      </div>`}
      ${item.latestTitle ? `<div class="monitor-latest">最新：${escapeHtml(item.latestTitle)}</div>` : ''}
      ${isNew ? `<div class="monitor-new-summary">${escapeHtml(monitorNewSummary(item))}</div>` : ''}
      <div class="monitor-updated">${escapeHtml(monitorUpdateInfo(item).label)}</div>
      <div class="monitor-checked">上次检查 ${escapeHtml(monitorCheckedLabel(item))}</div>
      <div class="monitor-card-actions">
        ${item.platform === 'youtube' && item.latestVideoLink ? `<a class="text-btn" href="${escapeAttr(appLink(item.latestVideoLink))}" target="_blank" rel="noopener noreferrer">最新视频 ↗</a>` : ''}<a class="text-btn" href="${escapeAttr(appLink(item.link))}" target="_blank" rel="noopener noreferrer">${item.platform === 'youtube' ? '频道 ↗' : '详情 ↗'}</a>
        ${isNew ? `<button class="text-btn" type="button" data-action="monitor-mark-seen" data-id="${escapeAttr(item.id)}">标记已看</button>` : ''}
        <button class="text-btn monitor-remove" type="button" data-action="monitor-remove" data-id="${escapeAttr(item.id)}">移除监测</button>
      </div>
    </div>
  </article>`;
}

function renderMonitor() {
  const root = document.querySelector('#monitor-list');
  if (!root) return;
  const items = (state.monitors || []).slice().sort((a, b) => Number(monitorHasNew(b)) - Number(monitorHasNew(a)) || String(b.lastCheckedAt || '').localeCompare(String(a.lastCheckedAt || '')));
  const news = items.filter(monitorHasNew);
  const summary = document.querySelector('#monitor-summary');
  if (summary) summary.textContent = items.length ? `${items.length} 部监测中${news.length ? ` · ${news.length} 部有更新` : ''}${monitorChecking ? ' · 检查中…' : ''}` : 'CLIFF / NovelaPlay / YouTube / HiTwo';
  const refreshBtn = document.querySelector('#monitor-refresh-btn');
  if (refreshBtn) { refreshBtn.disabled = monitorChecking || !items.length; refreshBtn.textContent = monitorChecking ? '检查中…' : '立即检查'; }
  const seenBtn = document.querySelector('#monitor-seen-all-btn');
  if (seenBtn) seenBtn.hidden = !news.length;
  root.innerHTML = items.length ? items.map(monitorCard).join('')
    : `<div class="empty-state">还没有监测的作品。<br><button class="text-btn" type="button" data-action="monitor-add">添加监测 →</button></div>`;
  hydrateIcons(root);
}

function libraryMonitorCandidates() {
  const monitored = new Set((state.monitors || []).map(item => monitorKey(item.platform, item.key)));
  return state.works.map(work => ({work, ref: workMonitorRef(work)}))
    .filter(({ref}) => ref && !monitored.has(monitorKey(ref.platform, ref.key)));
}
function monitorCandidatesMarkup() {
  const candidates = libraryMonitorCandidates();
  if (!candidates.length) return '';
  return `<div class="monitor-candidates"><div class="monitor-candidates-title">作品库</div>${candidates.map(({work, ref}) => `
    <div class="monitor-candidate">
      <span class="monitor-candidate-copy"><strong>${escapeHtml(work.title)}</strong><small>${monitorPlatformLabel(ref.platform)} · ${Number(work.totalEpisodes) || 0} 集</small></span>
      <button class="secondary-btn small" type="button" data-action="monitor-add-library" data-platform="${ref.platform}" data-slug="${escapeAttr(ref.key)}">加入监测</button>
    </div>`).join('')}</div>`;
}

function cliffUrl(path) {
  if (!path) return '';
  try {
    const raw = String(path);
    if (raw.startsWith('/api/')) {
      if (raw.startsWith('/api/assets/')) return cliffAssetProxyUrl(`${CLIFF_ORIGIN}${raw}`);
      return `${CLIFF_API_BASE}${raw.slice(4)}`;
    }
    return new URL(path, CLIFF_ORIGIN).href;
  } catch { return ''; }
}

function cliffWorkFromCatalog(item) {
  if (!item?.slug) return null;
  return {
    slug: String(item.slug),
    title: String(item.title || '未命名作品'),
    creator: String(item.channel?.name || ''),
    episodeCount: Math.max(0, Number(item.episodeCount) || 0),
    coverImage: cliffUrl(item.posterUrl),
    tags: [...new Set([...(Array.isArray(item.tags) ? item.tags : []), ...(Array.isArray(item.genres) ? item.genres : [])].map(tag => String(tag).trim()).filter(Boolean))],
    synopsis: String(item.synopsis || '')
  };
}

async function fetchCliffJson(url) {
  const response = await fetch(url, {headers: {Accept: 'application/json'}, credentials: 'omit'});
  if (!response.ok) throw new Error(`CLIFF 请求失败（${response.status}）`);
  return response.json();
}

function platformImportMarkup(results = [], message = '', source = 'cliff', mode = 'import') {
  const isNovelaplay = source === 'novelaplay';
  const isHitwo = source === 'hitwo';
  const rows = results.map(item => {
    const key = (isNovelaplay || isHitwo) ? item.id : item.slug;
    const action = mode === 'monitor' ? (isHitwo ? 'monitor-add-hitwo' : isNovelaplay ? 'monitor-add-novelaplay' : 'monitor-add-cliff') : (isHitwo ? 'import-hitwo-work' : isNovelaplay ? 'import-novelaplay-work' : 'import-cliff-work');
    return `<button class="cliff-result" type="button" data-action="${action}" data-slug="${escapeAttr(key)}"><img src="${escapeAttr(item.coverImage || '')}" alt="" /><span class="cliff-result-copy"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.creator || '未填写主创')} · ${item.episodeCount ? `${item.episodeCount} 集` : '集数未知'}</small>${item.tags?.length ? `<em>${escapeHtml(item.tags.slice(0, 3).join(' · '))}</em>` : ''}</span><span class="cliff-result-arrow">›</span></button>`;
  }).join('');
  return message ? `<div class="cliff-import-message">${escapeHtml(message)}</div>` : rows || '<div class="cliff-import-message">输入作品名称开始搜索。</div>';
}

function openCliffImportModal(source = 'cliff', mode = 'import') {
  const isNovelaplay = source === 'novelaplay';
  const isYoutube = source === 'youtube' && mode === 'monitor';
  const isHitwo = source === 'hitwo';
  const linkOnly = isYoutube;
  const label = isYoutube ? 'YouTube' : isHitwo ? 'HiTwo' : isNovelaplay ? 'NovelaPlay' : 'CLIFF';
  const searchPlaceholder = '搜索作品名称或主创';
  const urlPlaceholder = isYoutube ? 'https://www.youtube.com/@频道 或视频链接' : isHitwo ? 'https://xkhuyu.top/dramas/...' : isNovelaplay ? 'https://novelaplay.app/zh/series/...' : 'https://watchcliff.com/zh-Hans/work/...';
  const help = isYoutube
    ? '粘贴 YouTube 频道链接或任意视频链接，加入监测后自动检查新视频。'
    : isHitwo
    ? (mode === 'monitor' ? '搜索 HiTwo 剧名加入监测，或粘贴官网作品详情链接。App 分享邀请链接无法解析。' : '搜索 HiTwo 剧名导入，或粘贴官网作品详情链接。App 分享邀请链接无法解析。')
    : mode === 'monitor'
    ? (isNovelaplay ? '搜索 NovelaPlay 公开作品，加入监测后自动检查新集。' : '搜索 CLIFF 公开作品，加入监测后自动检查新集。')
    : (isNovelaplay ? '搜索 NovelaPlay 公开作品，自动填充封面、名称、主创、集数和标签。' : '搜索 CLIFF 公开作品，自动填充封面、名称、主创、集数和标签。');
  const tabs = `<button class="choice-chip ${source === 'cliff' ? 'active' : ''}" type="button" data-action="switch-import-platform" data-platform="cliff" data-mode="${mode}">CLIFF</button><button class="choice-chip ${isNovelaplay ? 'active' : ''}" type="button" data-action="switch-import-platform" data-platform="novelaplay" data-mode="${mode}">NovelaPlay</button>${mode === 'monitor' ? `<button class="choice-chip ${isYoutube ? 'active' : ''}" type="button" data-action="switch-import-platform" data-platform="youtube" data-mode="${mode}">YouTube</button>` : ''}<button class="choice-chip ${isHitwo ? 'active' : ''}" type="button" data-action="switch-import-platform" data-platform="hitwo" data-mode="${mode}">HiTwo</button>`;
  const searchForm = linkOnly ? '' : `<form id="cliff-search-form" data-import-platform="${source}" data-mode="${mode}"><div class="cliff-search-row"><input id="cliff-search-input" type="search" placeholder="${searchPlaceholder}" autocomplete="off" /><button class="primary-btn small" type="submit">搜索</button></div></form>`;
  const urlLabel = isYoutube ? '粘贴 YouTube 频道或视频链接' : `也可以粘贴 ${label} 作品链接`;
  const results = linkOnly ? `<div class="cliff-import-message">粘贴链接后点「${mode === 'monitor' ? '加入监测' : '识别'}」。</div>` : platformImportMarkup([], '', source, mode);
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal cliff-import-modal" role="dialog" aria-modal="true" aria-labelledby="cliff-import-title"><div class="modal-header"><div><p class="eyebrow">IMPORT FROM PLATFORM</p><h2 id="cliff-import-title">${mode === 'monitor' ? '添加监测' : '从平台导入'}</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><div class="platform-import-tabs" role="tablist" aria-label="选择平台">${tabs}</div><p class="cliff-import-help">${help}</p>${searchForm}<div class="cliff-url-import"><label for="cliff-work-url">${urlLabel}</label><div class="cliff-search-row"><input id="cliff-work-url" type="url" placeholder="${urlPlaceholder}" /><button class="secondary-btn small" type="button" data-action="import-platform-url" data-platform="${source}" data-mode="${mode}">${mode === 'monitor' ? '加入监测' : '识别'}</button></div></div><div id="cliff-import-results" class="cliff-import-results">${results}</div>${mode === 'monitor' ? monitorCandidatesMarkup() : ''}<div class="modal-footer">${mode === 'monitor' ? '<button class="secondary-btn" type="button" data-action="close-modal">关闭</button>' : '<button class="secondary-btn" type="button" data-action="back-to-work-form">返回手动添加</button>'}</div></div></div>`;
  document.body.classList.add('modal-open');
  document.querySelector(linkOnly ? '#cliff-work-url' : '#cliff-search-input')?.focus();
}

async function searchCliffWorks(query, mode = 'import') {
  const results = document.querySelector('#cliff-import-results');
  if (!results) return;
  const text = String(query || '').trim();
  if (!text) { results.innerHTML = platformImportMarkup([], '', 'cliff', mode); return; }
  results.innerHTML = platformImportMarkup([], '正在搜索 CLIFF…', 'cliff', mode);
  try {
    const payload = await fetchCliffJson(`${CLIFF_API_BASE}/catalog?locale=zh-Hans&limit=60&q=${encodeURIComponent(text)}`);
    const items = Array.isArray(payload?.data?.works) ? payload.data.works.map(cliffWorkFromCatalog).filter(Boolean) : [];
    results.innerHTML = platformImportMarkup(items, items.length ? '' : '没有找到匹配的 CLIFF 作品。', 'cliff', mode);
  } catch (error) {
    console.error(error);
    results.innerHTML = platformImportMarkup([], '暂时无法连接 CLIFF，请检查网络后重试，或直接粘贴作品链接。', 'cliff', mode);
  }
}

function cliffSlugFromUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    if (url.hostname !== 'watchcliff.com' && !url.hostname.endsWith('.watchcliff.com')) return '';
    const match = url.pathname.match(/\/work\/([^/?#]+)/i);
    return match ? decodeURIComponent(match[1]) : '';
  } catch { return ''; }
}

async function importCliffWork(slug) {
  const normalizedSlug = String(slug || '').trim();
  if (!normalizedSlug) { toast('无法识别 CLIFF 作品链接'); return; }
  const resultRoot = document.querySelector('#cliff-import-results');
  if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '正在读取作品信息…', 'cliff');
  try {
    const detail = await fetchCliffDetail(normalizedSlug);
    const imported = {title:detail.title, creator:detail.creator, platform:'CLIFF', platformLink:CLIFF_ORIGIN, status:'want', totalEpisodes:detail.mainCount, watchedEpisodes:0, rating:0, tags:detail.tags, link:detail.link, nextUpdate:'', updateRule:{type:'once'}, review:'', priceTotal:0, pricePerEpisode:0, cover:'cover-ocean', coverText:detail.title, coverImage:detail.coverImage, lastWatched:''};
    closeModal();
    openAddModal(imported, {imported:true});
    toast('已读取 CLIFF 作品信息，请确认后保存');
  } catch (error) {
    console.error(error);
    if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '读取失败，请确认链接有效或稍后重试。', 'cliff');
  }
}
async function searchNovelaplayWorks(query, mode = 'import') {
  const results = document.querySelector('#cliff-import-results');
  if (!results) return;
  const text = String(query || '').trim();
  if (!text) { results.innerHTML = platformImportMarkup([], '', 'novelaplay', mode); return; }
  results.innerHTML = platformImportMarkup([], '正在搜索 NovelaPlay…', 'novelaplay', mode);
  try {
    const items = await searchNovelaplayCatalog(text);
    results.innerHTML = platformImportMarkup(items, items.length ? '' : '没有找到匹配的 NovelaPlay 作品。', 'novelaplay', mode);
  } catch (error) {
    console.error(error);
    results.innerHTML = platformImportMarkup([], '暂时无法连接 NovelaPlay，请检查网络后重试，或直接粘贴作品链接。', 'novelaplay', mode);
  }
}

function novelaplayIdFromUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    if (url.hostname !== 'novelaplay.app' && !url.hostname.endsWith('.novelaplay.app')) return '';
    const match = url.pathname.match(/\/(?:series|s)\/([^/?#]+)/i);
    return match ? decodeURIComponent(match[1]) : '';
  } catch { return ''; }
}

async function importNovelaplayWork(id) {
  const normalizedId = String(id || '').trim();
  if (!normalizedId) { toast('无法识别 NovelaPlay 作品链接'); return; }
  const resultRoot = document.querySelector('#cliff-import-results');
  if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '正在读取作品信息…', 'novelaplay');
  try {
    const detail = await fetchNovelaplayDetail(normalizedId);
    const imported = {title:detail.title, creator:detail.creator, platform:'Novela Play', platformLink:NOVELAPLAY_ORIGIN, status:'want', totalEpisodes:detail.mainCount, watchedEpisodes:0, rating:0, tags:detail.tags, link:detail.link, nextUpdate:'', updateRule:{type:'once'}, review:'', priceTotal:0, pricePerEpisode:0, cover:'cover-ocean', coverText:detail.title, coverImage:detail.coverImage, lastWatched:''};
    closeModal();
    openAddModal(imported, {imported:true});
    toast('已读取 NovelaPlay 作品信息，请确认后保存');
  } catch (error) {
    console.error(error);
    if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '读取失败，请确认链接有效或稍后重试。', 'novelaplay');
  }
}
async function importHitwoWork(id) {
  const normalizedId = String(id || '').trim();
  if (!normalizedId) { toast('无法识别 HiTwo 作品链接'); return; }
  const resultRoot = document.querySelector('#cliff-import-results');
  if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '正在读取作品信息…', 'hitwo');
  try {
    const detail = await fetchHitwoDetail(normalizedId);
    const imported = {title:detail.title, creator:detail.creator, platform:'Hitwo', platformLink:HITWO_ORIGIN, status:'want', totalEpisodes:detail.mainCount, watchedEpisodes:0, rating:0, tags:detail.tags, link:detail.link, nextUpdate:'', updateRule:{type:'once'}, review:'', priceTotal:0, pricePerEpisode:0, cover:'cover-ocean', coverText:detail.title, coverImage:detail.coverImage, lastWatched:''};
    closeModal();
    openAddModal(imported, {imported:true});
    toast('已读取 HiTwo 作品信息，请确认后保存');
  } catch (error) {
    console.error(error);
    if (resultRoot) resultRoot.innerHTML = platformImportMarkup([], '读取失败，请确认链接有效或稍后重试。', 'hitwo');
  }
}
function openAddModal(existing, {imported = false} = {}) {
  const isEditing = Boolean(existing?.id) && !imported;
  const w = existing || {title:'',creator:'',platform:'',platformLink:'',status:'want',totalEpisodes:0,watchedEpisodes:0,rating:0,tags:[],link:'',nextUpdate:'',updateRule:{type:'once'},review:'',priceTotal:0,pricePerEpisode:0,cover:'cover-ocean',coverText:'',coverImage:''};
  const statuses = ['want','watching','done','paused','dropped'];
  const customPlatform = w.platform && !PRESET_PLATFORMS.includes(w.platform) ? w.platform : '';
  const savedCustomPlatforms = customPlatforms.filter(platform => !PRESET_PLATFORMS.includes(platform.name));
  const platformOptions = [...new Set([...(customPlatform ? [customPlatform] : []), ...savedCustomPlatforms.map(platform => platform.name), ...PRESET_PLATFORMS])];
  const rawRule = w.updateRule || {type:'once'};
  const updateRule = typeof rawRule === 'string' ? {type:rawRule} : rawRule;
  const updateRuleType = updateRule.type || 'once';
  const updateWeekday = Number.isFinite(Number(updateRule.weekday)) ? Number(updateRule.weekday) : (w.nextUpdate ? parseISODate(w.nextUpdate).getDay() : 1);
  const updateMonthday = Number.isFinite(Number(updateRule.monthday)) ? Number(updateRule.monthday) : (w.nextUpdate ? parseISODate(w.nextUpdate).getDate() : 1);
  const updateNth = Number.isFinite(Number(updateRule.nth)) ? Number(updateRule.nth) : (w.nextUpdate ? Math.ceil(parseISODate(w.nextUpdate).getDate() / 7) : 1);
  const statusChoices = statuses.map(status => `<button class="choice-chip ${w.status === status ? 'active' : ''}" type="button" data-action="select-choice" data-choice-group="status" data-choice-value="${status}">${statusLabel(status)}</button>`).join('');
  const platformChoices = platformOptions.map(platform => { const savedPlatform = savedCustomPlatforms.find(item => item.name === platform); const link = w.platform === platform ? w.platformLink || savedPlatform?.link || '' : savedPlatform?.link || ''; return `<button class="choice-chip ${w.platform === platform ? 'active' : ''} ${savedPlatform ? 'custom-platform' : ''}" type="button" data-action="select-choice" data-choice-group="platform" data-choice-value="${escapeAttr(platform)}" data-choice-platform-link="${escapeAttr(link)}">${escapeHtml(platform)}</button>`; }).join('');
  const updateRuleMetaData = {weekday:updateWeekday, monthday:updateMonthday, nth:updateNth, intervalDays:Number(updateRule.intervalDays) || 1, customInterval:Number(updateRule.customInterval) || 1, customUnit:updateRule.customUnit || 'year', customLabel:updateRule.customLabel || ''};
  const updateRulePicker = scheduleRuleOptions(updateRuleType, w.nextUpdate || todayISO(), updateRuleMetaData);
  const customPicker = customSchedulePanel(updateRuleMetaData);
  const updateField = '';
  const ratingChoices = [1,2,3,4,5].map(index => `<button class="rating-star ${ratingStarClass(w.rating, index)}" type="button" data-action="form-rate" data-rating="${index}" aria-label="${index}星，点击左半为半星" title="点击左半为${index - .5}分，右半为${index}分">★</button>`).join('');
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal work-editor-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-header"><div><p class="eyebrow">${isEditing ? 'EDIT WORK' : imported ? 'IMPORT FROM PLATFORM' : 'NEW WORK'}</p><h2 id="modal-title">${isEditing ? '编辑作品' : '添加作品'}</h2></div><div class="modal-header-actions">${!isEditing ? '<button class="secondary-btn small" type="button" data-action="open-platform-import">从平台导入</button>' : ''}<button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div></div><form id="work-form"><div class="work-form-grid"><div class="form-field full"><label>封面</label><div class="cover-editor"><div id="form-cover-preview">${cover(w,'cover-editor-preview')}</div><div class="cover-editor-tools"><div class="cover-action-row"><label class="secondary-btn small file-btn" for="form-cover-file">本地上传</label><input id="form-cover-file" type="file" accept="image/*" hidden /><button class="secondary-btn small" type="button" data-action="clear-cover">清除封面</button></div><div class="cover-url-row"><input id="form-cover-image" name="coverImage" value="${escapeAttr(w.coverImage||'')}" placeholder="粘贴网络图片地址" /><button class="secondary-btn small" type="button" data-action="apply-cover-url">使用</button></div><button class="text-btn cover-search-btn" type="button" data-action="search-cover">搜索网络封面 ↗</button></div></div></div><div class="form-field full"><label for="form-title">作品名称 *</label><input id="form-title" name="title" required value="${escapeAttr(w.title)}" placeholder="例如：雾港来信" /></div><div class="form-field full"><label for="form-creator">作者 / 主创</label><input id="form-creator" name="creator" value="${escapeAttr(w.creator||'')}" placeholder="例如：林见山" /></div><div class="form-field full"><label>平台</label><input id="form-platform" name="platform" type="hidden" value="${escapeAttr(w.platform||'')}" /><div class="choice-group" id="platform-choices">${platformChoices}<button class="choice-chip choice-add" type="button" data-action="add-custom-platform">＋ 自定义</button></div></div><div class="form-field full"><label>观看状态</label><input id="form-status" name="status" type="hidden" value="${escapeAttr(w.status)}" /><div class="choice-group">${statusChoices}</div></div><div class="form-field"><label for="form-total">总集数</label><input id="form-total" name="totalEpisodes" type="number" min="0" value="${isEditing || imported ? (w.totalEpisodes || '') : ''}" placeholder="例如：12（不确定可留空）" /></div><div class="form-field"><label for="form-watched">当前看到第几集</label><input id="form-watched" name="watchedEpisodes" type="text" inputmode="text" value="${escapeAttr(isEditing || imported ? (w.currentEpisodeName || w.watchedEpisodes || '') : '')}" placeholder="例如：6（加长版）、番外" /><span class="form-help">支持数字、文字或数字+文字。</span></div><div class="form-field full"><label>评分</label><input id="form-rating" name="rating" type="hidden" value="${Number(w.rating)||0}" /><div class="rating-form-picker" role="group" aria-label="作品评分">${ratingChoices}</div></div><div class="form-field full"><label for="form-tags">标签</label><input id="form-tags" name="tags" value="${escapeAttr((w.tags||[]).join('、'))}" placeholder="支持空格、顿号、中英文逗号分隔" /></div>${updateField}<div class="form-field full"><label for="form-review">评论 / 备注</label><textarea id="form-review" name="review" placeholder="写下你对这部作品的第一印象…">${escapeHtml(w.review||'')}</textarea></div><div class="form-field full"><label>消费价格</label><div class="price-input-grid"><div class="price-input-field"><label for="form-price-total">全集价格（元）</label><input id="form-price-total" name="priceTotal" type="number" min="0" step="0.01" value="${w.priceTotal || ''}" placeholder="例如：12" /></div><div class="price-input-field"><label for="form-price-per-episode">单集价格（元）</label><input id="form-price-per-episode" name="pricePerEpisode" type="number" min="0" step="0.01" value="${w.pricePerEpisode || ''}" placeholder="例如：1" /></div></div><span class="form-help">填写全集价格后优先统计；否则按单价 × 已观看集数估算。</span></div></div><div class="modal-footer"><button class="secondary-btn" type="button" data-action="${isEditing ? 'delete-work' : 'close-modal'}" ${isEditing ? `data-id="${w.id}"` : ''}>${isEditing ? '删除作品' : '取消'}</button><button class="primary-btn" type="submit">保存作品</button></div></form></div>${isEditing ? `<div class="schedule-picker-backdrop" id="schedule-picker" data-action="close-update-rule-picker"><section class="schedule-picker-panel standard-schedule-panel" id="standard-schedule-panel" data-action="stop-update-rule-picker"><div class="schedule-picker-header"><h3>更新时间</h3><button type="button" class="modal-close" data-action="close-update-rule-picker" aria-label="关闭更新时间选择">×</button></div><div class="schedule-option-list">${updateRulePicker}</div></section>${customPicker}</div>` : ''}</div>`;
  document.body.classList.add('modal-open');
  document.querySelector('#schedule-picker')?.remove();
  document.querySelector('#form-platform')?.insertAdjacentHTML('afterend', `<input id="form-platform-link" name="platformLink" type="hidden" value="${escapeAttr(w.platformLink || '')}" />`);
  document.querySelector('#form-tags')?.closest('.form-field')?.insertAdjacentHTML('afterend', `<div class="form-field full"><label for="form-link">作品链接</label><input id="form-link" name="link" type="url" value="${escapeAttr(w.link || '')}" placeholder="粘贴作品链接（可选）" /></div>`);
  document.querySelector('#form-platform-link')?.addEventListener('input', e => { w.platformLink = e.currentTarget.value.trim(); });
  document.querySelector('#form-link')?.addEventListener('input', e => { w.link = e.currentTarget.value.trim(); });
  const updateCoverPreview = value => { document.querySelector('#form-cover-preview').innerHTML = cover({...w, coverImage:value}, 'cover-editor-preview'); };
  document.querySelector('#form-cover-image').addEventListener('input', e => updateCoverPreview(e.currentTarget.value.trim()));
  document.querySelector('#form-update')?.addEventListener('change', () => updateRuleVisibility(document.querySelector('#form-update-rule').value));
  document.querySelector('#custom-frequency')?.addEventListener('change', e => { const unit=document.querySelector('#custom-interval-unit'); if(unit) unit.textContent=customUnitLabel(e.currentTarget.value); });
  document.querySelector('#form-cover-file').addEventListener('change', async e => { const file=e.currentTarget.files[0]; if(!file) return; if(file.size > 12 * 1024 * 1024) { toast('封面图片不能超过 12MB'); return; } try { const compressed=await compressImageFile(file); document.querySelector('#form-cover-image').value=compressed; updateCoverPreview(compressed); toast('封面已压缩'); } catch { toast('封面处理失败，请换一张图片'); } });
  document.querySelector('#work-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const status = String(f.get('status') || 'want');
    const enteredTotal = Math.max(0, Number(f.get('totalEpisodes')) || 0);
     const enteredWatchedName = normalizeEpisodeName(f.get('watchedEpisodes'));
     const enteredWatched = Math.max(0, episodeNumberFromName(enteredWatchedName) ?? (Number(enteredWatchedName) || 0));
     const watchedValue = enteredWatched || (enteredWatchedName ? 1 : 0);
     const totalEpisodes = enteredTotal || (status === 'done' ? watchedValue : watchedValue > 0 ? watchedValue + 1 : 0);
     const watchedEpisodes = totalEpisodes ? Math.min(watchedValue, totalEpisodes) : watchedValue;
     const next = {...w, id: w.id || uid('work'), title:String(f.get('title') || '').trim(), status, platform:String(f.get('platform') || '').trim(), platformLink:w.platformLink || '', link:w.link || '', totalEpisodes, watchedEpisodes, currentEpisodeName:enteredWatchedName, creator:String(f.get('creator') || '').trim(), rating:Number(f.get('rating'))||0, nextUpdate:'', updateRule:{type:'once'}, tags:String(f.get('tags') || '').split(/[\s、,，]+/).map(s=>s.trim()).filter(Boolean), review:String(f.get('review') || '').trim(), priceTotal:Math.max(0, Number(f.get('priceTotal')) || 0), pricePerEpisode:Math.max(0, Number(f.get('pricePerEpisode')) || 0), coverImage:String(f.get('coverImage') || '').trim(), lastWatched:w.lastWatched || (watchedEpisodes ? todayISO() : '')};
    if (isEditing) state.works=state.works.map(x=>x.id===w.id?next:x);
    else {
      state.works.unshift(next);
       if (watchedEpisodes > 0 || enteredWatchedName) {
        state.events ||= [];
         state.events.unshift({id:uid('session'), workId:next.id, date:todayISO(), count:watchedEpisodes, fromEpisode:1, toEpisode:watchedEpisodes, ...(enteredWatchedName ? {episodeName:enteredWatchedName} : {}), note:episodeLabel({fromEpisode:1, toEpisode:watchedEpisodes, episodeName:enteredWatchedName}), comment:'', type:'watch', source:'session', createdAt:new Date().toISOString()});
      }
    }
    syncWorkSchedules(next);
    if(!saveData()) return;
    closeModal();
    render();
    toast(isEditing?'作品已更新':'作品已添加');
  });
}

function openDetail(id) {
  const w=getWork(id); if(!w) return;
  const detailTags = (w.tags || []).filter(Boolean);
  const detailTagRow = detailTags.length ? `<div class="tag-row detail-tag-row">${detailTags.map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>` : '';
  const workUrl = normalizeExternalUrl(w.link);
  const detailLink = workUrl ? `<a class="detail-work-link" href="${escapeAttr(appLink(workUrl))}" target="_blank" rel="noopener noreferrer">打开作品链接 ↗</a>` : '';
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true"><div class="modal-header"><div><p class="eyebrow">WORK DETAIL</p><h2>作品详情</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><div class="detail-layout"><div>${cover(w,'detail-cover')}</div><div class="detail-info"><div class="detail-title-row"><h3>${escapeHtml(w.title)}</h3><span class="status-badge ${statusClass(w.status)}">${statusLabel(w.status)}</span></div><div class="creator">${escapeHtml(w.creator||'未填写作者')} · ${escapeHtml(w.platform||'未设置平台')}</div>${detailLink}<div class="detail-progress progress-wrap"><div class="progress-info"><span>观看进度</span><strong>${w.watchedEpisodes} / ${w.totalEpisodes||'?'} 集</strong></div><div class="progress-track"><div class="progress-bar" style="width:${progress(w)}%"></div></div></div><div class="quick-actions" style="margin-top:14px"><button type="button" data-action="edit-work" data-id="${w.id}">编辑资料</button><button class="primary-action" type="button" data-action="advance" data-id="${w.id}">下一集 +1</button></div>${detailTagRow}</div></div><div class="panel-heading" style="margin-top:24px"><div><p class="eyebrow">EPISODES</p><h2>集数进度</h2></div><span class="work-meta">点击记录观看 · 长按编辑</span></div><div class="episode-grid">${Array.from({length:Math.max(w.totalEpisodes||0,1)},(_,i)=>{const episode=i+1; return `<button class="episode-btn ${i<w.watchedEpisodes?'watched':''} ${i===w.watchedEpisodes?'current':''}" type="button" data-action="toggle-episode" data-id="${w.id}" data-episode="${episode}">${escapeHtml(episodeButtonLabel(w, episode))}</button>`;}).join('')}</div><div class="viewing-section"><div class="viewing-heading"><div><p class="eyebrow">WATCH TIMELINE</p><h2>观看时间线</h2></div></div>${renderViewingTimeline(w)}</div></div></div>`;
  document.body.classList.add('modal-open');
}

function episodeLabel(event) {
  if (event.episodeName) return normalizeEpisodeName(event.episodeName);
  if (event.fromEpisode && event.toEpisode) return event.fromEpisode === event.toEpisode ? `第 ${event.fromEpisode} 集` : `第 ${event.fromEpisode}-${event.toEpisode} 集`;
  return event.note || (event.count ? `观看 ${event.count} 集` : '观看记录');
}

function episodeButtonLabel(work, episode) {
  const event = findWatchEventForEpisode(work.id, episode);
  if (!event?.episodeName) return String(episode);
  const range = watchEventRange(event);
  return range.toEpisode === Number(episode) ? normalizeEpisodeName(event.episodeName) : String(episode);
}

function normalizeEpisodeName(value) {
  return String(value ?? '').replace(/\s+/g, '').trim();
}

function parseEpisodeNames(value) {
  const values = Array.isArray(value) ? value : String(value ?? '').split(/[、,，]+/);
  return [...new Set(values.map(normalizeEpisodeName).filter(Boolean))];
}

function episodeNumberFromName(value) {
  const match = normalizeEpisodeName(value).match(/^(\d+)/);
  return match ? Number(match[1]) : null;
}

function watchEventRange(event) {
  const count = Math.max(1, Number(event.count) || 1);
  const noteNumbers = String(event.note || '').match(/\d+/g)?.map(Number).filter(Number.isFinite) || [];
  const inferredTo = noteNumbers.length ? Math.max(...noteNumbers) : count;
  const toEpisode = Math.max(1, Number(event.toEpisode) || Number(event.fromEpisode) + count - 1 || inferredTo);
  const fromEpisode = Math.max(1, Number(event.fromEpisode) || toEpisode - count + 1);
  return {fromEpisode, toEpisode};
}

function watchEventSortValue(event) {
  const createdAt = event.createdAt ? Date.parse(event.createdAt) : 0;
  const range = watchEventRange(event);
  return {date: String(event.date || ''), createdAt: Number.isFinite(createdAt) ? createdAt : 0, episode: range.toEpisode};
}

function sortWatchEvents(events) {
  return events.slice().sort((a, b) => {
    const left = watchEventSortValue(a);
    const right = watchEventSortValue(b);
    return right.date.localeCompare(left.date) || right.createdAt - left.createdAt || right.episode - left.episode || String(b.id || '').localeCompare(String(a.id || ''));
  });
}

function renderViewingTimeline(work) {
  const events = sortWatchEvents((state.events || []).filter(event => event.workId === work.id && event.type === 'watch'));
  if (!events.length) return '<div class="viewing-empty">还没有观看记录，完成一次观看后可以在这里留下本次评论。</div>';
  return `<div class="viewing-timeline">${events.map(event => `<article class="viewing-entry" data-event-id="${escapeAttr(event.id)}" data-work-id="${escapeAttr(work.id)}" tabindex="0" role="button" aria-label="长按删除${escapeAttr(episodeLabel(event))}"><span class="viewing-entry-marker" aria-hidden="true"></span><div class="viewing-entry-main"><div class="viewing-entry-head"><strong>${escapeHtml(episodeLabel(event))}</strong><time>${dateLong(event.date)}</time></div>${event.comment ? `<p>${escapeHtml(event.comment)}</p>` : '<p class="viewing-entry-placeholder">未添加本次评论</p>'}</div></article>`).join('')}</div>`;
}

function parseEpisodeRange(value, totalEpisodes) {
  const numbers = String(value || '').match(/\d+/g)?.map(Number).filter(Number.isFinite) || [];
  if (!numbers.length || numbers.some(number => number < 1 || (totalEpisodes && number > totalEpisodes))) return null;
  const fromEpisode = Math.min(...numbers);
  const toEpisode = Math.min(Math.max(...numbers), totalEpisodes || Math.max(...numbers));
  return {fromEpisode, toEpisode};
}

function updateWorkProgress(work, targetEpisode, date) {
  const nextEpisode = Math.max(0, Math.min(Number(targetEpisode) || 0, work.totalEpisodes || Number.MAX_SAFE_INTEGER));
  work.watchedEpisodes = nextEpisode;
  if (date && nextEpisode > 0) work.lastWatched = [work.lastWatched || '', date].sort().pop() || date;
  if (work.totalEpisodes && nextEpisode >= work.totalEpisodes) work.status = 'done';
  else if (nextEpisode > 0 && work.status === 'want') work.status = 'watching';
  else if (nextEpisode < (work.totalEpisodes || Number.MAX_SAFE_INTEGER) && work.status === 'done') work.status = 'watching';
}

function updateQuickWatchEvent(id, targetEpisode, previousEpisode, date) {
  state.events ||= [];
  const delta = Number(targetEpisode) - Number(previousEpisode);
  const index = state.events.findIndex(event => event.workId === id && event.date === date && event.type === 'watch' && event.source !== 'session');
  const event = index >= 0 ? state.events[index] : null;
  if (delta > 0) {
    if (event) {
      event.count = (event.count || 0) + delta;
      event.fromEpisode = event.fromEpisode || Math.max(1, Number(previousEpisode) + 1);
      event.toEpisode = Number(targetEpisode);
      event.note = `看到第 ${targetEpisode} 集`;
    } else {
      state.events.unshift({id:uid('event'), workId:id, date, count:delta, fromEpisode:Number(previousEpisode)+1, toEpisode:Number(targetEpisode), note:`看到第 ${targetEpisode} 集`, type:'watch', source:'quick', createdAt:new Date().toISOString()});
    }
  } else if (delta < 0 && event) {
    event.count = Math.max(0, (event.count || 0) + delta);
    if (event.count === 0) state.events.splice(index, 1);
    else {
      event.fromEpisode = Math.max(1, Number(targetEpisode) - event.count + 1);
      event.toEpisode = Number(targetEpisode);
      event.note = `看到第 ${targetEpisode} 集`;
    }
  }
}

function commitEpisodeChange(id, targetEpisode, previousEpisode, date, comment='', source='session', openDetailAfter=false, episodePrice=null, episodeName='') {
  const w = getWork(id); if (!w) return;
  const target = Math.max(0, Math.min(Number(targetEpisode) || 0, w.totalEpisodes || Number.MAX_SAFE_INTEGER));
  const previous = Number(previousEpisode) || 0;
  let recorded = false;
  updateWorkProgress(w, target, date);
  if (source === 'quick') {
    updateQuickWatchEvent(id, target, previous, date);
  } else if (target > previous) {
    state.events ||= [];
    const price = episodePrice === null ? null : Math.max(0, Number(episodePrice) || 0);
    const fromEpisode = previous + 1;
    const toEpisode = target;
    const duplicate = state.events.some(event => {
      if (event.workId !== id || event.type !== 'watch' || event.source !== 'session') return false;
      if (event.date !== date || Number(event.fromEpisode) !== fromEpisode || Number(event.toEpisode) !== toEpisode) return false;
       if ((event.comment || '') !== comment || (event.episodeName || '') !== normalizeEpisodeName(episodeName)) return false;
      const eventPrice = Object.prototype.hasOwnProperty.call(event, 'price') ? Math.max(0, Number(event.price) || 0) : null;
      return eventPrice === price;
    });
    if (!duplicate) {
       const normalizedEpisodeName = normalizeEpisodeName(episodeName);
       state.events.unshift({id:uid('session'), workId:id, date, count:target-previous, fromEpisode, toEpisode, ...(normalizedEpisodeName ? {episodeName:normalizedEpisodeName} : {}), note:episodeLabel({fromEpisode, toEpisode, episodeName:normalizedEpisodeName}), comment, ...(price === null ? {} : {price}), type:'watch', source:'session', createdAt:new Date().toISOString()});
      recorded = true;
    }
  }
  saveData();
  render();
  if (openDetailAfter) openDetail(id);
  toast(target > previous ? (recorded ? '观看记录已保存' : '观看记录已存在') : '观看进度已更新');
}

function syncWorkFromWatchEvents(workId) {
  const work = getWork(workId); if (!work) return;
  const events = (state.events || []).filter(event => event.workId === workId && event.type === 'watch');
  const maxEpisode = events.reduce((max, event) => Math.max(max, watchEventRange(event).toEpisode), 0);
  work.watchedEpisodes = work.totalEpisodes ? Math.min(maxEpisode, work.totalEpisodes) : maxEpisode;
  const dates = events.map(event => String(event.date || '')).filter(Boolean).sort();
  work.lastWatched = dates[dates.length - 1] || '';
  if (work.totalEpisodes && work.watchedEpisodes >= work.totalEpisodes) work.status = 'done';
  else if (work.status === 'done') work.status = work.watchedEpisodes ? 'watching' : 'want';
}

function findWatchEventForEpisode(workId, episode) {
  const target = Number(episode) || 0;
  return sortWatchEvents((state.events || []).filter(event => {
    if (event.workId !== workId || event.type !== 'watch') return false;
    const range = watchEventRange(event);
    return target >= range.fromEpisode && target <= range.toEpisode;
  }))[0] || null;
}

function updateWatchEvent(eventId, values) {
  const event = (state.events || []).find(item => item.id === eventId && item.type === 'watch');
  if (!event) return false;
  event.date = values.date || event.date || todayISO();
  event.comment = values.comment || '';
  const episodeName = normalizeEpisodeName(values.episodeName);
  if (episodeName) event.episodeName = episodeName;
  else delete event.episodeName;
  if (values.price === null || values.price === '') delete event.price;
  else event.price = Math.max(0, Number(values.price) || 0);
  syncWorkFromWatchEvents(event.workId);
  saveData();
  render();
  openDetail(event.workId);
  toast('观看记录已修改');
  return true;
}

function openDeleteWatchEventDialog(eventId, workId) {
  const event = (state.events || []).find(item => item.id === eventId && item.type === 'watch');
  if (!event) return;
  const restoreDetail = ` data-restore-detail="${escapeAttr(workId)}"`;
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"${restoreDetail}><div class="modal confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-watch-event-title"><div class="modal-header"><div><p class="eyebrow">DELETE RECORD</p><h2 id="delete-watch-event-title">删除观看记录</h2></div><button class="modal-close" type="button" data-action="close-modal"${restoreDetail} aria-label="关闭">×</button></div><p>确定删除“${escapeHtml(episodeLabel(event))} · ${escapeHtml(dateLong(event.date))}”吗？删除后会同步调整观看进度。</p><div class="modal-footer"><button class="secondary-btn" type="button" data-action="close-modal"${restoreDetail}>取消</button><button class="danger-btn" type="button" data-action="delete-watch-event" data-event-id="${escapeAttr(eventId)}" data-work-id="${escapeAttr(workId)}">删除记录</button></div></div></div>`;
  document.body.classList.add('modal-open');
}

function openSessionModal(id, targetEpisode, previousEpisode, openDetailAfter=false, editingEvent=null) {
  const w=getWork(id); if(!w) return;
  const range = editingEvent ? watchEventRange(editingEvent) : null;
  const target = Math.max(0, Math.min(Number(range?.toEpisode || targetEpisode) || 0, w.totalEpisodes || Number.MAX_SAFE_INTEGER));
  const title = editingEvent ? '编辑观看记录' : '记录观看';
  const eyebrow = editingEvent ? 'EDIT SESSION' : 'WATCH SESSION';
  const date = editingEvent?.date || todayISO();
  const price = editingEvent && Object.prototype.hasOwnProperty.call(editingEvent, 'price') ? editingEvent.price : '';
  const comment = editingEvent?.comment || '';
  const episodeName = editingEvent?.episodeName || '';
  const restoreDetail = openDetailAfter ? ` data-restore-detail="${escapeAttr(id)}"` : '';
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"${restoreDetail}><div class="modal session-modal" role="dialog" aria-modal="true" aria-labelledby="session-modal-title"><div class="modal-header"><div><p class="eyebrow">${eyebrow}</p><h2 id="session-modal-title">${title}</h2></div><button class="modal-close" type="button" data-action="close-modal"${restoreDetail} aria-label="关闭">×</button></div><p class="session-work-name">${escapeHtml(w.title)} · ${escapeHtml(episodeLabel(editingEvent || {fromEpisode:target, toEpisode:target}))}</p><form id="session-form"><div class="form-grid"><div class="form-field full"><label for="session-episode-name">集数名称</label><input id="session-episode-name" name="episodeName" type="text" inputmode="text" value="${escapeAttr(episodeName)}" placeholder="例如：6（加长版）、番外、7上集" /><span class="form-help">可填写数字、文字或数字+文字。</span></div><div class="form-field full"><label for="session-date">观看时间</label><input id="session-date" name="date" type="date" value="${escapeAttr(date)}" required /></div><div class="form-field full"><label for="session-price">本集价格（元）</label><input id="session-price" name="price" type="number" min="0" step="0.01" value="${escapeAttr(price)}" placeholder="免费可填写 0" /></div><div class="form-field full"><label for="session-comment">本次评论</label><textarea id="session-comment" name="comment" placeholder="记录这次看的感受…">${escapeHtml(comment)}</textarea></div></div><div class="modal-footer"><button class="secondary-btn" type="button" data-action="close-modal"${restoreDetail}>取消</button><button class="primary-btn" type="submit">${editingEvent ? '保存修改' : '保存记录'}</button></div></form></div></div>`;
  document.body.classList.add('modal-open');
  let saving = false;
  document.querySelector('#session-form').addEventListener('submit', e => {
    e.preventDefault();
    if (saving) return;
    saving = true;
    const submitButton = e.currentTarget.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    const form = new FormData(e.currentTarget);
    const date = String(form.get('date') || todayISO());
    const priceValue = String(form.get('price') || '').trim();
    const price = priceValue === '' ? null : Math.max(0, Number(priceValue) || 0);
    const comment = String(form.get('comment') || '').trim();
     const episodeName = normalizeEpisodeName(form.get('episodeName'));
    closeModal();
     if (editingEvent) updateWatchEvent(editingEvent.id, {date, comment, price, episodeName});
     else commitEpisodeChange(id, target, previousEpisode, date, comment, 'session', openDetailAfter, price, episodeName);
  });
}

function updateTodayWatchEvent(id, episode, delta) {
  state.events ||= [];
  const date = todayISO();
  const index = state.events.findIndex(event => event.workId === id && event.date === date && event.type === 'watch' && event.source !== 'session');
  const event = index >= 0 ? state.events[index] : null;
  if (delta > 0) {
    if (event) {
      event.count = (event.count || 0) + delta;
      event.note = `看到第 ${episode} 集`;
    } else {
      state.events.unshift({id:uid('event'), workId:id, date, count:delta, note:`看到第 ${episode} 集`, type:'watch', source:'quick', createdAt:new Date().toISOString()});
    }
  } else if (delta < 0 && event) {
    event.count = Math.max(0, (event.count || 0) + delta);
    if (event.count === 0) state.events.splice(index, 1);
    else event.note = `看到第 ${episode} 集`;
  }
}

function requestEpisodeChange(id, targetEpisode, previousEpisode, openDetailAfter=false) {
  if (Number(targetEpisode) === Number(previousEpisode)) return;
  if (quickRecordEnabled()) commitEpisodeChange(id, targetEpisode, previousEpisode, todayISO(), '', 'quick', openDetailAfter);
  else openSessionModal(id, targetEpisode, previousEpisode, openDetailAfter);
}
function toggleEpisode(id, episode, openDetailAfter=false) { const w=getWork(id); if(!w) return; const previous=Number(w.watchedEpisodes)||0; const ep=Number(episode); const target=ep <= previous ? Math.max(0, ep-1) : ep; requestEpisodeChange(id, target, previous, openDetailAfter); }
function advance(id, openDetailAfter=false) { const w=getWork(id); if(!w) return; const previous=Number(w.watchedEpisodes)||0; const target=w.totalEpisodes && previous >= w.totalEpisodes ? 1 : Math.min(previous+1, w.totalEpisodes||previous+1); requestEpisodeChange(id, target, previous, openDetailAfter); }
function decrement(id, openDetailAfter=false) { const w=getWork(id); if(!w || w.watchedEpisodes <= 0) return; const previous=Number(w.watchedEpisodes)||0; requestEpisodeChange(id, previous-1, previous, openDetailAfter); }
function rateWork(id, rating) { const w=getWork(id); if(!w) return; w.rating = Math.max(0, Math.min(5, Number(rating))); saveData(); render(); toast(`${w.title} 评分 ${w.rating.toFixed(1)} 分`); }
function closeModal() { document.querySelector('#modal-root').innerHTML=''; document.body.classList.remove('modal-open'); }
function handleMobileBack() {
  const modal = document.querySelector('#modal-root > *');
  if (modal) {
    const restoreId = modal.dataset.restoreDetail || '';
    closeModal();
    if (restoreId) openDetail(restoreId);
    return true;
  }
  if (currentView === 'lists') {
    if (listsBackAction === 'back-lists') renderListsIndex();
    else { currentView = 'settings'; render(); }
    return true;
  }
  if (currentView !== 'home') {
    currentView = 'home';
    render();
    return true;
  }
  return false;
}
window.__jijiHandleBack = handleMobileBack;
function toast(message) { const el=document.querySelector('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(window.__toast); window.__toast=setTimeout(()=>el.classList.remove('show'),2600); }
function renderReleaseNotesModal() {
  const historyMarkup = RELEASE_HISTORY.map((release, index) => `<article class="release-history-card ${index === 0 ? 'is-expanded' : ''}" data-action="toggle-release-card" role="button" tabindex="0" aria-expanded="${index === 0 ? 'true' : 'false'}"><div class="release-history-card-head"><div><strong>v${escapeHtml(release.version)}</strong><span>${escapeHtml(release.title)}</span><small>${escapeHtml(release.date)}</small></div><span class="release-history-chevron" aria-hidden="true">⌄</span></div><div class="release-history-card-body"><ul>${release.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div></article>`).join('');
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop release-notes-backdrop"><div class="modal release-notes-modal" role="dialog" aria-modal="true" aria-labelledby="release-notes-title"><div class="release-notes-heading"><p class="eyebrow">RELEASE NOTES</p><h2 id="release-notes-title">每次更新内容</h2><span></span></div><div class="release-history-content">${historyMarkup}</div><div class="modal-footer"><button class="primary-btn release-notes-confirm" type="button" data-action="close-modal">关闭</button></div></div></div>`;
  document.body.classList.add('modal-open');
}
function showReleaseNotesIfNeeded() {
  try { if (localStorage.getItem(RELEASE_NOTES_STORAGE_KEY) === RELEASE_NOTES_VERSION) return; } catch {}
  renderReleaseNotesModal();
}
function openAboutModal() { renderReleaseNotesModal(); }
function appUpdateSnoozed(versionCode) {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_UPDATE_SNOOZE_KEY) || 'null');
    return Number(saved?.versionCode) === Number(versionCode) && Number(saved?.until) > Date.now();
  } catch { return false; }
}
function snoozeAppUpdate(versionCode, days = 1) {
  try { localStorage.setItem(APP_UPDATE_SNOOZE_KEY, JSON.stringify({versionCode, until: Date.now() + days * 24 * 60 * 60 * 1000})); } catch {}
}
function showAppUpdateModal(update) {
  const notes = Array.isArray(update.notes) ? update.notes : [];
  const noteMarkup = notes.length ? `<ul>${notes.map(note => `<li>${escapeHtml(note)}</li>`).join('')}</ul>` : '<p>本次更新包含功能优化和问题修复。</p>';
  const downloadUrl = normalizeExternalUrl(update.apkUrl || APK_DOWNLOAD_URL) || APK_DOWNLOAD_URL;
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop app-update-backdrop"><div class="modal app-update-modal" role="dialog" aria-modal="true" aria-labelledby="app-update-title"><div class="release-notes-heading"><p class="eyebrow">APP UPDATE</p><h2 id="app-update-title">发现新版本</h2><span></span></div><div class="app-update-summary"><strong>剧迹 ${escapeHtml(update.versionName || '')}</strong><span>${escapeHtml(update.title || '版本更新')}</span></div><div class="release-notes-content"><h3>更新内容</h3>${noteMarkup}</div><div class="modal-footer app-update-actions"><button class="secondary-btn" type="button" data-action="snooze-app-update" data-version-code="${escapeAttr(update.versionCode)}">稍后提醒</button><button class="primary-btn" type="button" data-action="download-app-update" data-url="${escapeAttr(downloadUrl)}" data-version-code="${escapeAttr(update.versionCode)}">立即下载</button></div></div></div>`;
  document.body.classList.add('modal-open');
}
async function checkForAppUpdate(manual = false) {
  if (manual && window.Android?.checkForAppUpdate) {
    toast('正在检查更新…');
    window.Android.checkForAppUpdate();
    return;
  }
  if (location.protocol === 'file:') return;
  try {
    const response = await fetch(`${APP_UPDATE_MANIFEST_URL}?t=${Date.now()}`, {cache: 'no-store'});
    if (!response.ok) throw new Error('update manifest unavailable');
    const shown = handleAppUpdatePayload(await response.json(), {manual});
    if (manual && !shown) toast('当前已是最新版本');
  } catch {
    if (manual) toast('检查更新失败，请稍后重试');
  }
}
function handleAppUpdatePayload(update, {manual = false} = {}) {
  const versionCode = Number(update?.versionCode);
  if (!Number.isFinite(versionCode) || versionCode <= APP_VERSION_CODE || (!manual && appUpdateSnoozed(versionCode))) return false;
  showAppUpdateModal(update);
  return true;
}
window.__jijiNativeUpdate = handleAppUpdatePayload;
window.__jijiNativeUpdateResult = update => {
  const shown = handleAppUpdatePayload(update, {manual: true});
  if (!shown) toast('当前已是最新版本');
};
window.__jijiNativeUpdateError = () => toast('检查更新失败，请稍后重试');
function escapeAttr(v) { return String(v ?? '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

const APP_PACKAGES = [
  {hosts:['youtube.com','www.youtube.com','m.youtube.com','youtu.be'], pkg:'com.google.android.youtube'},
  {hosts:['watchcliff.com','www.watchcliff.com'], pkg:'com.netty.cliff'},
  {hosts:['novelaplay.app','www.novelaplay.app'], pkg:'so.novelaplay'}
];
function appLink(url) {
  if (!url || !/Android/i.test(navigator.userAgent || '')) return url;
  try {
    const u = new URL(url);
    const hit = APP_PACKAGES.find(e => e.hosts.includes(u.hostname.toLowerCase()));
    if (!hit) return url;
    return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=${hit.pkg};S.browser_fallback_url=${encodeURIComponent(url)};end`;
  } catch { return url; }
}
function escapeHtml(v) { return String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function exportData() { const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`剧迹备份-${todayISO()}.json`; a.click(); URL.revokeObjectURL(a.href); toast('数据已导出'); }
function importData() { document.querySelector('#import-file').click(); }

function listItemSource(item) {
  const work = item?.workId ? getWork(item.workId) : null;
  return work ? {...work, ...(item.snapshot || {})} : (item?.snapshot || {});
}
function remoteCoverUrl(value) {
  const url = normalizeExternalUrl(value);
  return /^https?:\/\//i.test(url) ? url : '';
}
function listSharePayload(list) {
  return {
    type: 'jiji-list',
    version: 1,
    name: list.name || '未命名清单',
    items: (list.items || []).map(item => {
      const source = listItemSource(item);
      return {title:String(source.title || '未命名作品'), creator:String(source.creator || ''), rating:Number(source.rating) || 0, tags:Array.isArray(source.tags) ? source.tags.map(tag => String(tag).trim()).filter(Boolean) : [], review:String(item.listReview || ''), coverImage:remoteCoverUrl(source.coverImage)};
    })
  };
}
function encodeShareCode(payload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = '';
  bytes.forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
function decodeShareCode(value) {
  try {
    const normalized = String(value || '').trim().replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - normalized.length % 4) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    const payload = JSON.parse(new TextDecoder().decode(bytes));
    if (payload?.type !== 'jiji-list' || !Array.isArray(payload.items)) throw new Error('invalid list');
    return {type:'jiji-list', version:1, name:String(payload.name || '导入清单'), items:payload.items.map(item => ({title:String(item.title || '未命名作品'), creator:String(item.creator || ''), rating:Number(item.rating) || 0, tags:Array.isArray(item.tags) ? item.tags.map(tag => String(tag).trim()).filter(Boolean) : [], review:String(item.review || ''), coverImage:remoteCoverUrl(item.coverImage)}))};
  } catch { return null; }
}
function updateListsPageHeader({backAction='back-settings', actions=''}) {
  listsBackAction = backAction;
  listsContextActions = actions;
  syncContextActions();
}
function openListsModal() { currentView = 'lists'; render(); }
function renderListsIndex() {
  const content = document.querySelector('#lists-page-content');
  if (!content) return;
  state.lists ||= [];
  updateListsPageHeader({actions:'<button class="icon-btn soft context-icon-btn" type="button" data-action="new-list" aria-label="新建清单" title="新建清单">'+icon('plus')+'</button><button class="icon-btn soft context-icon-btn" type="button" data-action="import-list" aria-label="导入清单" title="导入清单">'+icon('upload')+'</button>'});
  const rows = state.lists.map(list => { const preview = (list.items || []).slice(0, 3).map(item => { const source = listItemSource(item); return cover({...source, cover:source.cover || 'cover-ocean', coverText:source.coverText || source.title}, 'list-summary-cover'); }).join(''); const completed = (list.items || []).filter(item => { const source=listItemSource(item); return source.status === 'done' || (source.totalEpisodes && source.watchedEpisodes >= source.totalEpisodes); }).length; const percentage = list.items?.length ? Math.round(completed / list.items.length * 100) : 0; return `<div class="list-summary" data-list-id="${escapeAttr(list.id)}"><button class="list-summary-main" type="button" data-action="open-list" data-list-id="${escapeAttr(list.id)}"><div class="list-summary-covers">${preview || '<div class="cover list-summary-cover cover-ocean"><span>清单</span></div>'}</div><div class="list-summary-copy"><strong>${escapeHtml(list.name)}</strong><span>${(list.items || []).length} 条记录</span></div><span class="list-summary-progress">${percentage}%</span></button></div>`; }).join('');
  content.innerHTML = rows || '<div class="list-empty">还没有清单，创建一个来整理想看的作品。</div>';
}
function renderListForm() {
  const content = document.querySelector('#lists-page-content');
  if (!content) return;
  updateListsPageHeader({backAction:'back-lists'});
  content.innerHTML = `<div class="list-form-panel"><div class="form-field"><label for="new-list-name">清单名称</label><input id="new-list-name" placeholder="例如：本周更新、年度推荐" autofocus /></div><button class="primary-btn list-form-save" type="button" data-action="save-list">创建清单</button></div>`;
  document.querySelector('#new-list-name')?.focus();
}
function renderListDetail(listId) {
  const list = (state.lists || []).find(item => item.id === listId);
  const content = document.querySelector('#lists-page-content');
  if (!list || !content) return;
  updateListsPageHeader({backAction:'back-lists', actions:`<button class="icon-btn soft context-icon-btn" type="button" data-action="add-list-work" data-list-id="${escapeAttr(list.id)}" aria-label="添加作品" title="添加作品">${icon('plus')}</button><button class="icon-btn soft context-icon-btn" type="button" data-action="share-list" data-list-id="${escapeAttr(list.id)}" aria-label="分享清单" title="分享清单">${icon('share')}</button>`});
  const items = (list.items || []).map((item, index) => { const source = listItemSource(item); const review = String(item.listReview || '').trim(); const tags = Array.isArray(source.tags) ? source.tags.filter(Boolean).slice(0, 4) : []; return `<button class="list-work-row" type="button" data-action="edit-list-item" data-list-id="${escapeAttr(list.id)}" data-item-index="${index}" aria-label="编辑${escapeAttr(source.title || '未命名作品')}"><span class="list-work-row-main">${cover({...source, cover:source.cover || 'cover-ocean', coverText:source.coverText || source.title}, 'list-work-cover')}<span class="list-work-copy"><strong>${escapeHtml(source.title || '未命名作品')}</strong><span>${escapeHtml(source.creator || '未填写作者')}</span>${tags.length ? `<span class="list-work-tags">${tags.map(tag => `<em>${escapeHtml(tag)}</em>`).join('')}</span>` : ''}${review ? `<span class="list-work-review">${escapeHtml(review)}</span>` : ''}</span></span></button>`; }).join('');
  content.innerHTML = `<div class="list-work-list">${items || '<div class="list-empty">清单还是空的，点击右上角“添加”选择作品吧。</div>'}</div>`;
}
function openListItemEditor(listId, itemIndex) {
  const list = (state.lists || []).find(item => item.id === listId);
  const index = Number(itemIndex);
  const item = list?.items?.[index];
  if (!list || !item) return;
  const source = listItemSource(item);
  const tags = Array.isArray(source.tags) ? source.tags.filter(Boolean) : [];
  const meta = [source.creator || '未填写作者', source.platform || '未设置平台'].join(' · ');
  const rating = Number(source.rating) > 0 ? `★ ${Number(source.rating).toFixed(1)}` : '未评分';
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal list-item-editor-modal" role="dialog" aria-modal="true" aria-labelledby="list-item-editor-title"><div class="modal-header"><div><p class="eyebrow">EDIT LIST ITEM</p><h2 id="list-item-editor-title">编辑影评</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><div class="list-item-source"><div>${cover({...source, cover:source.cover || 'cover-ocean', coverText:source.coverText || source.title}, 'list-item-editor-cover')}</div><div class="list-item-source-copy"><strong>${escapeHtml(source.title || '未命名作品')}</strong><span>${escapeHtml(meta)}</span><span class="share-rating">${rating}</span>${tags.length ? `<span class="share-work-tags">${tags.slice(0, 6).map(tag => `<em>${escapeHtml(tag)}</em>`).join('')}</span>` : ''}</div></div><form id="list-item-editor-form"><div class="form-field full"><label for="list-item-review">影评</label><textarea id="list-item-review" name="review" rows="7" placeholder="写下你对这部作品的看法…">${escapeHtml(item.listReview || '')}</textarea></div><div class="modal-footer"><button class="danger-btn" type="button" data-action="delete-list-item" data-list-id="${escapeAttr(list.id)}" data-item-index="${index}">删除</button><button class="primary-btn" type="button" data-action="save-list-item" data-list-id="${escapeAttr(list.id)}" data-item-index="${index}">保存</button></div></form></div></div>`;
  document.body.classList.add('modal-open');
}
function openListAddPicker(listId) {
  const list = (state.lists || []).find(item => item.id === listId);
  if (!list) return;
  const available = state.works.filter(work => !(list.items || []).some(item => item.workId === work.id));
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal list-picker-modal" role="dialog" aria-modal="true" aria-labelledby="list-picker-title"><div class="modal-header"><div><p class="eyebrow">ADD WORKS</p><h2 id="list-picker-title">添加到${escapeHtml(list.name)}</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><div class="list-picker-items">${available.map(work => `<label class="list-picker-item"><input type="checkbox" name="list-picker-work" value="${escapeAttr(work.id)}" /><span>${escapeHtml(work.title)}</span><small>${escapeHtml(work.creator || '未填写作者')}</small></label>`).join('') || '<div class="list-empty">作品库里没有可添加的作品。</div>'}</div><div class="modal-footer"><button class="secondary-btn" type="button" data-action="close-modal">取消</button><button class="primary-btn" type="button" data-action="confirm-add-list-work" data-list-id="${escapeAttr(list.id)}" ${available.length ? '' : 'disabled'}>添加</button></div></div></div>`;
  document.body.classList.add('modal-open');
}
function openListReviewDialog(listId, itemIndex) {
  const list = (state.lists || []).find(item => item.id === listId); const item = list?.items?.[Number(itemIndex)];
  if (!list || !item) return;
  const source = listItemSource(item);
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal list-review-modal" role="dialog" aria-modal="true" aria-labelledby="list-review-title"><div class="modal-header"><div><p class="eyebrow">LIST REVIEW</p><h2 id="list-review-title">${escapeHtml(source.title || '作品影评')}</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><div class="form-field"><label for="list-review-input">这部作品的影评</label><textarea id="list-review-input" rows="6" placeholder="写下你对这部作品的看法…">${escapeHtml(item.listReview || '')}</textarea></div><div class="modal-footer"><button class="secondary-btn" type="button" data-action="close-modal">取消</button><button class="primary-btn" type="button" data-action="save-list-review" data-list-id="${escapeAttr(list.id)}" data-item-index="${Number(itemIndex)}">保存影评</button></div></div></div>`;
  document.body.classList.add('modal-open');
}
function openDeleteListDialog(listId) {
  const list = (state.lists || []).find(item => item.id === listId); if (!list) return;
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-list-title"><div class="modal-header"><div><p class="eyebrow">DELETE LIST</p><h2 id="delete-list-title">删除清单</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><p>确定删除“${escapeHtml(list.name)}”吗？清单里的作品不会被删除。</p><div class="modal-footer"><button class="secondary-btn" type="button" data-action="close-modal">取消</button><button class="danger-btn" type="button" data-action="confirm-delete-list" data-list-id="${escapeAttr(list.id)}">删除清单</button></div></div></div>`;
  document.body.classList.add('modal-open');
}
function openListShare(listId) {
  const list = (state.lists || []).find(item => item.id === listId);
  if (!list) return;
  const payload = listSharePayload(list);
  const code = encodeShareCode(payload);
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal list-share-modal" role="dialog" aria-modal="true" aria-labelledby="list-share-title"><div class="modal-header"><div><p class="eyebrow">SHARE LIST</p><h2 id="list-share-title">${escapeHtml(list.name)}</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><div class="share-preview-list">${payload.items.map(item => `<article class="share-work-card">${cover({...item, cover:item.coverImage ? 'cover-ocean' : 'cover-ocean', coverText:item.title}, 'share-work-cover')}<div class="share-work-info"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.creator || '未填写作者')}</span><span class="share-rating">${item.rating ? `★ ${item.rating.toFixed(1)}` : '未评分'}</span>${item.tags?.length ? `<span class="share-work-tags">${item.tags.slice(0, 4).map(tag => `<em>${escapeHtml(tag)}</em>`).join('')}</span>` : ''}<p>${escapeHtml(item.review || '暂无影评')}</p></div></article>`).join('') || '<div class="list-empty">清单里还没有作品。</div>'}</div><div class="share-code-section"><p class="eyebrow">分享码</p><div class="share-code-row"><input id="list-share-code" readonly value="${escapeAttr(code)}" aria-label="清单分享码" /><button class="secondary-btn small" type="button" data-action="copy-list-code">复制</button></div></div></div></div>`;
  document.body.classList.add('modal-open');
}
let pendingListImport = null;
function renderListImport(code='') {
  document.querySelector('#modal-root').innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal list-import-modal" role="dialog" aria-modal="true" aria-labelledby="list-import-title"><div class="modal-header"><div><p class="eyebrow">IMPORT LIST</p><h2 id="list-import-title">导入清单</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><div id="list-import-content"><div class="form-field"><label for="list-import-code">分享码</label><textarea id="list-import-code" rows="5" placeholder="粘贴剧迹分享码">${escapeHtml(code)}</textarea></div><button class="primary-btn" type="button" data-action="parse-list-code">解析分享码</button></div></div></div>`;
  document.body.classList.add('modal-open');
  if (code) parseListCode(code);
}
function parseListCode(code=document.querySelector('#list-import-code')?.value || '') {
  const payload = decodeShareCode(code);
  if (!payload) { toast('分享码无效或已损坏'); return; }
  pendingListImport = payload;
  const content = document.querySelector('#list-import-content');
  if (!content) return;
  content.innerHTML = `<p class="import-list-help">${escapeHtml(payload.name)} · ${payload.items.length} 部作品</p><div class="import-list-items">${payload.items.map((item, index) => `<label class="import-list-item"><input type="checkbox" name="import-list-item" value="${index}" checked /><span>${escapeHtml(item.title)}</span><small>${escapeHtml(item.creator || '未填写作者')}</small></label>`).join('')}</div><div class="modal-footer"><button class="secondary-btn" type="button" data-action="back-import-list">重新输入</button><button class="primary-btn" type="button" data-action="confirm-import-list">导入清单</button></div>`;
}
function addImportedList() {
  if (!pendingListImport) return;
  const selected = new Set([...document.querySelectorAll('input[name="import-list-item"]:checked')].map(input => Number(input.value)));
  const importedItems = pendingListImport.items.map((item, index) => {
    let workId = '';
    if (selected.has(index)) {
      const existing = state.works.find(work => work.title.trim().toLowerCase() === item.title.trim().toLowerCase());
      if (existing) workId = existing.id;
      else {
        const work = {id:uid('work'), title:item.title, creator:item.creator, platform:'', platformLink:'', status:'want', totalEpisodes:0, watchedEpisodes:0, rating:Number(item.rating) || 0, tags:Array.isArray(item.tags) ? item.tags : [], link:'', nextUpdate:'', updateRule:{type:'once'}, review:'', priceTotal:0, pricePerEpisode:0, cover:'cover-ocean', coverText:item.title, coverImage:remoteCoverUrl(item.coverImage), lastWatched:''};
        state.works.unshift(work);
        workId = work.id;
      }
    }
    return {workId, snapshot:item, listReview:item.review || ''};
  });
  state.lists ||= [];
  state.lists.unshift({id:uid('list'), name:pendingListImport.name, items:importedItems});
  saveData();
  pendingListImport = null;
  closeModal();
  render();
  toast(selected.size ? `清单已导入，${selected.size} 部作品已加入作品库` : '清单已导入');
}
function quickUpdateOptions() {
  return state.works.map(work => '<option value="' + escapeAttr(work.id) + '">' + escapeHtml(work.title) + (work.platform ? ' · ' + escapeHtml(work.platform) : '') + '</option>').join('');
}

function parseUpdateEpisodes(value) {
  const text = String(value || '').replace(/更新第/g, '').replace(/第/g, '').replace(/集/g, '');
  return parseEpisodeNames(text);
}

function formatUpdateEpisodes(value) {
  const episodes = Array.isArray(value) ? value : parseUpdateEpisodes(value);
  return episodes.length ? `更新第 ${episodes.join('、')} 集` : '';
}

function openQuickUpdateModal(scheduleId=null) {
  const root = document.querySelector('#modal-root');
  if (!root) return;
  const requestedId = String(scheduleId || '');
  const parsedIndex = scheduleId === null || scheduleId === undefined || scheduleId === '' ? NaN : Number(scheduleId);
  const editingIndex = requestedId && (state.schedules || []).some(schedule => schedule.id === requestedId)
    ? state.schedules.findIndex(schedule => schedule.id === requestedId)
    : Number.isInteger(parsedIndex) && parsedIndex >= 0 && parsedIndex < (state.schedules || []).length ? parsedIndex : -1;
  const existing = editingIndex >= 0 ? state.schedules[editingIndex] : null;
  const existingWork = existing ? getWork(existing.workId) : null;
  const selectedWorkId = existingWork?.id || '__new__';
  const initialEpisodes = existing?.episodes?.join('、') || (existing?.label ? parseUpdateEpisodes(existing.label).join('、') : '');
  const modalTitle = existing ? '编辑更新安排' : '添加更新安排';
  const secondaryButton = existing ? `<button class="secondary-btn schedule-delete-btn" type="button" data-action="delete-schedule" data-schedule-id="${escapeAttr(existing.id || '')}" data-schedule-index="${editingIndex}">删除记录</button>` : '<button class="secondary-btn" type="button" data-action="close-modal">取消</button>';
  root.insertAdjacentHTML('beforeend', `<div class="modal-backdrop quick-update-backdrop" data-action="close-modal"><div class="modal quick-update-modal" role="dialog" aria-modal="true" aria-labelledby="quick-update-title"><div class="modal-header"><div><p class="eyebrow">${existing ? 'EDIT UPDATE' : 'QUICK UPDATE'}</p><h2 id="quick-update-title">${modalTitle}</h2></div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">×</button></div><form id="quick-update-form"><div class="form-field"><label for="quick-update-work-trigger">作品</label><input id="quick-update-work" name="work" type="hidden" value="${escapeAttr(selectedWorkId)}" /><button id="quick-update-work-trigger" class="quick-work-trigger" type="button" data-action="open-quick-work-picker" aria-haspopup="dialog"><span id="quick-update-work-label"></span><span class="quick-work-trigger-chevron">⌄</span></button></div><div class="form-field" id="quick-update-title-field"><label for="quick-update-new-title">新作品名称</label><input id="quick-update-new-title" name="newTitle" placeholder="例如：雾港来信" /></div><div class="form-field"><label for="quick-update-episodes">更新剧集</label><input id="quick-update-episodes" name="episodes" value="${escapeAttr(initialEpisodes)}" placeholder="例如：6（加长版）、番外、7上集" required /><span class="form-help">支持数字、文字和数字+文字；多集请用顿号或中英文逗号分隔，空格会自动删除。</span></div><div class="form-field"><label for="quick-update-date">更新日期</label><input id="quick-update-date" name="date" type="date" value="${escapeAttr(existing?.date || todayISO())}" required /></div><div class="custom-platform-actions">${secondaryButton}<button class="primary-btn" type="submit">${existing ? '保存修改' : '保存更新'}</button></div></form></div><div class="quick-work-picker-backdrop" id="quick-work-picker" data-action="close-quick-work-picker" hidden><section class="quick-work-picker-panel" role="dialog" aria-modal="true" aria-labelledby="quick-work-picker-title" data-action="stop-quick-work-picker"><div class="quick-work-picker-header"><div><p class="eyebrow">SELECT WORK</p><h3 id="quick-work-picker-title">选择作品</h3></div><button class="modal-close" type="button" data-action="close-quick-work-picker" aria-label="关闭作品选择">×</button></div><div class="quick-work-search"><span class="icon" data-icon="search"></span><input id="quick-work-search" type="search" placeholder="搜索作品名称、作者或平台" autocomplete="off" /></div><div id="quick-work-options" class="quick-work-option-list"></div></section></div></div>`);
  document.body.classList.add('modal-open');
  const workInput = document.querySelector('#quick-update-work');
  const workLabel = document.querySelector('#quick-update-work-label');
  const newTitleField = document.querySelector('#quick-update-title-field');
  const syncWorkSelection = () => {
    const selectedId = workInput?.value || '__new__';
    const selectedWork = selectedId === '__new__' ? null : getWork(selectedId);
    if (workLabel) workLabel.textContent = selectedWork ? `${selectedWork.title}${selectedWork.platform ? ` · ${selectedWork.platform}` : ''}` : '＋ 新建作品';
    if (newTitleField) newTitleField.hidden = selectedId !== '__new__';
  };
  const renderWorkOptions = (query='') => {
    const keyword = String(query || '').trim().toLocaleLowerCase();
    const selectedId = workInput?.value || '__new__';
    const works = state.works.filter(work => {
      if (!keyword) return true;
      return [work.title, work.creator, work.platform, ...(work.tags || [])].join(' ').toLocaleLowerCase().includes(keyword);
    });
    const optionMarkup = [{id:'__new__', title:'＋ 新建作品', creator:'手动填写作品信息', platform:''}, ...works].map(work => `<button class="quick-work-option ${work.id === selectedId ? 'active' : ''}" type="button" data-action="select-quick-work" data-work-id="${escapeAttr(work.id)}"><span class="quick-work-option-copy"><strong>${escapeHtml(work.title)}</strong><small>${escapeHtml(work.id === '__new__' ? work.creator : `${work.creator || '未填写作者'}${work.platform ? ` · ${work.platform}` : ''}`)}</small></span><i class="quick-work-option-radio" aria-hidden="true"></i></button>`).join('');
    const optionsRoot = document.querySelector('#quick-work-options');
    if (optionsRoot) optionsRoot.innerHTML = optionMarkup || '<p class="quick-work-empty">没有找到匹配的作品</p>';
    hydrateIcons();
  };
  syncWorkSelection();
  renderWorkOptions();
  document.querySelector('#quick-work-search')?.addEventListener('input', event => renderWorkOptions(event.target.value));
  document.querySelector('#quick-update-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const episodes = parseUpdateEpisodes(form.get('episodes'));
    const date = String(form.get('date') || todayISO());
     if (!episodes.length) { toast('请填写更新剧集'); return; }
    let work = getWork(String(form.get('work') || ''));
    if (String(form.get('work')) === '__new__') {
      const title = String(form.get('newTitle') || '').trim();
      if (!title) { toast('请填写新作品名称'); return; }
      work = {id:uid('work'), title, creator:'', platform:'', platformLink:'', status:'watching', totalEpisodes:0, watchedEpisodes:0, rating:0, tags:[], link:'', nextUpdate:'', updateRule:{type:'once'}, review:'', cover:'cover-ocean', coverText:title, coverImage:'', lastWatched:''};
      state.works.unshift(work);
    }
    if (!work) { toast('请选择作品'); return; }
    state.schedules ||= [];
    const label = formatUpdateEpisodes(episodes);
    if (editingIndex >= 0) state.schedules[editingIndex] = {...state.schedules[editingIndex], date, workId:work.id, episodes, label};
    else state.schedules.push({id:uid('schedule'), date, workId:work.id, episodes, label});
    if (!saveData()) return;
    closeModal();
    render();
    toast(existing ? '更新安排已修改' : '更新安排已添加');
  });
}

let listLongPressTimer = null;
let listLongPressTriggered = false;
let recordLongPressTimer = null;
let recordLongPressTarget = null;
let recordLongPressTriggered = false;
let recordLongPressStartX = 0;
let recordLongPressStartY = 0;
document.addEventListener('pointerdown', event => {
  const main = event.target.closest('.list-summary-main');
  if (!main) return;
  clearTimeout(listLongPressTimer);
  listLongPressTriggered = false;
  listLongPressTimer = window.setTimeout(() => { listLongPressTriggered = true; openDeleteListDialog(main.dataset.listId); }, 650);
});
document.addEventListener('pointerup', () => clearTimeout(listLongPressTimer));
document.addEventListener('pointercancel', () => clearTimeout(listLongPressTimer));
document.addEventListener('contextmenu', event => {
  const main = event.target.closest('.list-summary-main');
  if (!main) return;
  event.preventDefault();
  clearTimeout(listLongPressTimer);
  if (!listLongPressTriggered) { listLongPressTriggered = true; openDeleteListDialog(main.dataset.listId); }
});

function clearRecordLongPress() {
  clearTimeout(recordLongPressTimer);
  recordLongPressTimer = null;
  recordLongPressTarget?.classList.remove('long-press-active');
  recordLongPressTarget = null;
}

document.addEventListener('pointerdown', event => {
  const timelineEntry = event.target.closest('.viewing-entry');
  const episodeButton = event.target.closest('.episode-btn');
  const target = timelineEntry || episodeButton;
  if (!target || (event.pointerType === 'mouse' && event.button !== 0)) return;
  clearRecordLongPress();
  recordLongPressTriggered = false;
  recordLongPressTarget = target;
  recordLongPressStartX = event.clientX;
  recordLongPressStartY = event.clientY;
  recordLongPressTimer = window.setTimeout(() => {
    recordLongPressTriggered = true;
    target.classList.add('long-press-active');
    if (timelineEntry) openDeleteWatchEventDialog(timelineEntry.dataset.eventId, timelineEntry.dataset.workId);
    else {
      const workId = episodeButton.dataset.id;
      const episode = Number(episodeButton.dataset.episode);
      const eventToEdit = findWatchEventForEpisode(workId, episode);
      if (eventToEdit) {
        const range = watchEventRange(eventToEdit);
        openSessionModal(workId, range.toEpisode, range.fromEpisode - 1, true, eventToEdit);
      } else {
        openSessionModal(workId, episode, Math.max(0, episode - 1), true);
      }
    }
  }, 650);
});
document.addEventListener('pointermove', event => {
  if (!recordLongPressTimer) return;
  if (Math.abs(event.clientX - recordLongPressStartX) > 10 || Math.abs(event.clientY - recordLongPressStartY) > 10) clearRecordLongPress();
});
document.addEventListener('pointerup', clearRecordLongPress);
document.addEventListener('pointercancel', clearRecordLongPress);
document.addEventListener('contextmenu', event => {
  const timelineEntry = event.target.closest('.viewing-entry');
  const episodeButton = event.target.closest('.episode-btn');
  if (!timelineEntry && !episodeButton) return;
  event.preventDefault();
  clearRecordLongPress();
  recordLongPressTriggered = true;
  if (timelineEntry) openDeleteWatchEventDialog(timelineEntry.dataset.eventId, timelineEntry.dataset.workId);
  else {
    const eventToEdit = findWatchEventForEpisode(episodeButton.dataset.id, Number(episodeButton.dataset.episode));
    if (eventToEdit) {
      const range = watchEventRange(eventToEdit);
      openSessionModal(episodeButton.dataset.id, range.toEpisode, range.fromEpisode - 1, true, eventToEdit);
    }
  }
});

function openCustomPlatformDialog() {
  const currentName = document.querySelector('#form-platform')?.value || '';
  const currentLink = document.querySelector('#form-platform-link')?.value || '';
  const isSavedPlatform = customPlatforms.some(platform => platform.name === currentName);
  const secondaryAction = isSavedPlatform ? 'delete-custom-platform' : 'close-custom-platform';
  const secondaryLabel = isSavedPlatform ? '删除' : '取消';
  document.querySelector('#modal-root')?.insertAdjacentHTML('beforeend', `<div class="custom-platform-backdrop" data-action="close-custom-platform"><div class="custom-platform-dialog" role="dialog" aria-modal="true" aria-labelledby="custom-platform-title" data-action="stop-custom-platform"><div class="custom-platform-header"><h3 id="custom-platform-title">自定义平台</h3><button class="modal-close" type="button" data-action="close-custom-platform" aria-label="关闭">×</button></div><div class="form-field"><label for="custom-platform-name">平台名称</label><input id="custom-platform-name" value="${escapeAttr(currentName)}" placeholder="例如：某某短剧平台" /></div><div class="form-field"><label for="custom-platform-link">平台链接</label><input id="custom-platform-link" type="url" value="${escapeAttr(currentLink)}" placeholder="https://…" /></div><div class="custom-platform-actions"><button class="secondary-btn" type="button" data-action="${secondaryAction}">${secondaryLabel}</button><button class="primary-btn" type="button" data-action="save-custom-platform">保存</button></div></div></div>`);
  document.querySelector('#custom-platform-name')?.focus();
}

document.addEventListener('click', e => {
  if (listLongPressTriggered && e.target.closest('.list-summary-main')) { listLongPressTriggered = false; e.preventDefault(); return; }
  if (recordLongPressTriggered && (e.target.closest('.viewing-entry') || e.target.closest('.episode-btn'))) { recordLongPressTriggered = false; e.preventDefault(); return; }
  const nav=e.target.closest('[data-nav]'); if(nav){ currentView=nav.dataset.nav; render(); return; }
  const status=e.target.closest('[data-status]'); if(status){ libraryStatus=status.dataset.status; renderLibrary(); hydrateIcons(); return; }
  const action=e.target.closest('[data-action]'); if(!action) return; const type=action.dataset.action; if(type==='close-modal' && action.classList.contains('modal-backdrop') && e.target !== action) return;
  if(type==='select-calendar-day') {
    const date = action.dataset.date || todayISO();
    const selected = parseISODate(date);
    if (selected.getFullYear() !== calendarDate.getFullYear() || selected.getMonth() !== calendarDate.getMonth()) calendarDate = new Date(selected.getFullYear(), selected.getMonth(), 1);
    selectedCalendarDate = date;
    renderCalendar();
    hydrateIcons();
    return;
  }
  if(type==='open-lists') { openListsModal(); return; }
  if(type==='app-brand') {
    if (currentView === 'lists') {
      if (listsBackAction === 'back-lists') renderListsIndex();
      else { currentView = 'settings'; render(); }
    } else {
      currentView = 'home';
      render();
    }
    return;
  }
  if(type==='toggle-home-compact') { homeCompactMode = !homeCompactMode; saveHomeCompactMode(); render(); return; }
  if(type==='back-settings') { currentView='settings'; render(); return; }
  if(type==='new-list') { renderListForm(); return; }
  if(type==='back-lists') { renderListsIndex(); return; }
  if(type==='save-list') { const name=document.querySelector('#new-list-name')?.value.trim() || ''; if(!name) { toast('请填写清单名称'); return; } state.lists ||= []; const list={id:uid('list'), name, items:[]}; state.lists.unshift(list); saveData(); renderListDetail(list.id); toast('清单已创建'); return; }
  if(type==='open-list') { openListsModal(); renderListDetail(action.dataset.listId); return; }
  if(type==='share-list') { openListShare(action.dataset.listId); return; }
  if(type==='delete-list') { openDeleteListDialog(action.dataset.listId); return; }
  if(type==='confirm-delete-list') { const list=(state.lists || []).find(item => item.id === action.dataset.listId); if(!list) return; state.lists=state.lists.filter(item => item.id !== list.id); saveData(); closeModal(); renderListsIndex(); toast('清单已删除'); return; }
  if(type==='delete-watch-event') { const eventId=action.dataset.eventId; const workId=action.dataset.workId; const index=(state.events || []).findIndex(event => event.id === eventId && event.type === 'watch'); if(index < 0) return; state.events.splice(index, 1); syncWorkFromWatchEvents(workId); saveData(); closeModal(); render(); openDetail(workId); toast('观看记录已删除'); return; }
  if(type==='add-list-work') { openListAddPicker(action.dataset.listId); return; }
  if(type==='confirm-add-list-work') { const list=(state.lists || []).find(item => item.id === action.dataset.listId); if(!list) return; const ids=[...document.querySelectorAll('input[name="list-picker-work"]:checked')].map(input => input.value); if(!ids.length) { toast('请选择作品'); return; } list.items ||= []; ids.forEach(id => { if(!list.items.some(item => item.workId === id)) list.items.push({workId:id, listReview:''}); }); saveData(); closeModal(); renderListDetail(list.id); toast(`已添加 ${ids.length} 部作品`); return; }
  if(type==='edit-list-item') { openListItemEditor(action.dataset.listId, action.dataset.itemIndex); return; }
  if(type==='save-list-item') { const list=(state.lists || []).find(item => item.id === action.dataset.listId); const index=Number(action.dataset.itemIndex); const item=list?.items?.[index]; if(!list || !item) return; item.listReview=document.querySelector('#list-item-review')?.value.trim() || ''; saveData(); closeModal(); renderListDetail(list.id); toast('影评已保存'); return; }
  if(type==='delete-list-item') { const list=(state.lists || []).find(item => item.id === action.dataset.listId); const index=Number(action.dataset.itemIndex); if(!list || !list.items?.[index]) return; if(!window.confirm('确定从此清单删除这部作品吗？')) return; list.items.splice(index, 1); saveData(); closeModal(); renderListDetail(list.id); toast('作品已从清单移除'); return; }
  if(type==='edit-list-review') { openListReviewDialog(action.dataset.listId, action.dataset.itemIndex); return; }
  if(type==='save-list-review') { const list=(state.lists || []).find(item => item.id === action.dataset.listId); const index=Number(action.dataset.itemIndex); if(!list || !list.items?.[index]) return; list.items[index].listReview=document.querySelector('#list-review-input')?.value.trim() || ''; saveData(); closeModal(); renderListDetail(list.id); toast('清单影评已保存'); return; }
  if(type==='remove-list-item') { const list=(state.lists || []).find(item => item.id === action.dataset.listId); const index=Number(action.dataset.itemIndex); if(!list || !Number.isInteger(index)) return; list.items.splice(index, 1); saveData(); renderListDetail(list.id); return; }
  if(type==='ack-release-notes') { try { localStorage.setItem(RELEASE_NOTES_STORAGE_KEY, RELEASE_NOTES_VERSION); } catch {} closeModal(); return; }
  if(type==='toggle-release-card') { const card=action.closest('.release-history-card'); if(!card) return; const expanded=card.classList.toggle('is-expanded'); card.setAttribute('aria-expanded', expanded ? 'true' : 'false'); return; }
  if(type==='open-about') { openAboutModal(); return; }
  if(type==='check-app-update') { checkForAppUpdate(true); return; }
  if(type==='download-apk') { const opened = window.open(APK_DOWNLOAD_URL, '_blank', 'noopener,noreferrer'); if (!opened) window.location.href = APK_DOWNLOAD_URL; toast('下载密码：hh9c'); return; }
  if(type==='snooze-app-update') { snoozeAppUpdate(Number(action.dataset.versionCode)); closeModal(); toast('已暂缓提醒'); return; }
  if(type==='download-app-update') { snoozeAppUpdate(Number(action.dataset.versionCode), 7); const url = action.dataset.url || APK_DOWNLOAD_URL; const opened = window.open(url, '_blank', 'noopener,noreferrer'); if (!opened) window.location.href = url; return; }
  if(type==='import-list') { renderListImport(); return; }
  if(type==='parse-list-code') { parseListCode(); return; }
  if(type==='back-import-list') { renderListImport(); return; }
  if(type==='confirm-import-list') { addImportedList(); return; }
  if(type==='copy-list-code') { const input=document.querySelector('#list-share-code'); if(!input) return; const fallback=()=>{ input.select(); document.execCommand('copy'); toast('分享码已复制'); }; const copyPromise=navigator.clipboard?.writeText(input.value); if(copyPromise) copyPromise.then(() => toast('分享码已复制')).catch(fallback); else fallback(); return; }
  if(type==='add-work') openAddModal();
  if(type==='open-monitor') { currentView='monitor'; render(); return; }
  if(type==='monitor-add') { openCliffImportModal('cliff', 'monitor'); return; }
  if(type==='monitor-refresh') { checkMonitors({manual:true}); return; }
  if(type==='monitor-mark-seen') { const item=(state.monitors || []).find(m => m.id === action.dataset.id); if(item) { item.seenMain=item.mainCount; item.seenSpecial=item.specialCount; item.seenTrailer=item.trailerCount; item.seenVideoId=item.latestVideoId || ''; saveData(); render(); } return; }
  if(type==='monitor-seen-all') { (state.monitors || []).forEach(item => { item.seenMain=item.mainCount; item.seenSpecial=item.specialCount; item.seenTrailer=item.trailerCount; item.seenVideoId=item.latestVideoId || ''; }); saveData(); render(); return; }
  if(type==='monitor-remove') { const item=(state.monitors || []).find(m => m.id === action.dataset.id); if(!item) return; if(!window.confirm(`确定移除《${item.title}》的监测吗？`)) return; state.monitors=state.monitors.filter(m => m.id !== item.id); saveData(); render(); toast('已移除监测'); return; }
  if(type==='monitor-add-cliff') { addMonitor('cliff', action.dataset.slug); return; }
  if(type==='monitor-add-novelaplay') { addMonitor('novelaplay', action.dataset.slug); return; }
  if(type==='monitor-add-hitwo') { addMonitor('hitwo', action.dataset.slug); return; }
  if(type==='monitor-add-library') { addMonitor(action.dataset.platform, action.dataset.slug); return; }
  if(type==='open-cliff-import' || type==='open-platform-import') { openCliffImportModal('cliff'); return; }
  if(type==='switch-import-platform') { openCliffImportModal(action.dataset.platform || 'cliff', action.dataset.mode || 'import'); return; }
  if(type==='import-cliff-url') { importCliffWork(cliffSlugFromUrl(document.querySelector('#cliff-work-url')?.value)); return; }
  if(type==='import-cliff-work') { importCliffWork(action.dataset.slug); return; }
  if(type==='import-platform-url') { const source=action.dataset.platform || 'cliff'; const urlValue=document.querySelector('#cliff-work-url')?.value; if(action.dataset.mode === 'monitor') { source==='youtube' ? addMonitor('youtube', urlValue) : source==='novelaplay' ? addMonitor('novelaplay', novelaplayIdFromUrl(urlValue)) : source==='hitwo' ? handleHitwoUrl(urlValue, 'monitor') : addMonitor('cliff', cliffSlugFromUrl(urlValue)); } else { source==='novelaplay' ? importNovelaplayWork(novelaplayIdFromUrl(urlValue)) : source==='hitwo' ? handleHitwoUrl(urlValue, 'import') : importCliffWork(cliffSlugFromUrl(urlValue)); } return; }
  if(type==='import-novelaplay-work') { importNovelaplayWork(action.dataset.slug); return; }
  if(type==='import-hitwo-work') { importHitwoWork(action.dataset.slug); return; }
  if(type==='back-to-work-form') { closeModal(); openAddModal(); return; }
  if(type==='quick-update') { openQuickUpdateModal(); return; }
  if(type==='edit-schedule') { openQuickUpdateModal(action.dataset.scheduleId || action.dataset.scheduleIndex); return; }
  if(type==='open-quick-work-picker') { const picker=document.querySelector('#quick-work-picker'); if(picker) { picker.hidden=false; picker.classList.add('is-open'); document.querySelector('#quick-work-search')?.focus(); } return; }
  if(type==='close-quick-work-picker') { if(action.classList.contains('quick-work-picker-backdrop') && e.target !== action) return; const picker=document.querySelector('#quick-work-picker'); if(picker) { picker.hidden=true; picker.classList.remove('is-open'); } return; }
  if(type==='stop-quick-work-picker') return;
  if(type==='select-quick-work') { const input=document.querySelector('#quick-update-work'); if(input) input.value=action.dataset.workId || '__new__'; const picker=document.querySelector('#quick-work-picker'); if(picker) { picker.hidden=true; picker.classList.remove('is-open'); } document.querySelector('#quick-update-work-label') && (document.querySelector('#quick-update-work-label').textContent = input?.value === '__new__' ? '＋ 新建作品' : `${getWork(input?.value)?.title || '选择作品'}${getWork(input?.value)?.platform ? ` · ${getWork(input.value).platform}` : ''}`); document.querySelector('#quick-update-title-field')?.toggleAttribute('hidden', input?.value !== '__new__'); document.querySelectorAll('#quick-work-options .quick-work-option').forEach(option => option.classList.toggle('active', option === action)); return; }
  if(type==='delete-schedule') { const requestedId=String(action.dataset.scheduleId || ''); const index=requestedId ? state.schedules?.findIndex(schedule => schedule.id === requestedId) : Number(action.dataset.scheduleIndex); const schedule=index >= 0 ? state.schedules?.[index] : null; if(!schedule) return; if(!window.confirm('确定删除这条更新安排吗？')) return; state.schedules.splice(index, 1); saveData(); closeModal(); render(); toast('更新安排已删除'); return; }
  if(type==='select-choice') { const group=action.dataset.choiceGroup; document.querySelectorAll(`[data-choice-group="${group}"]`).forEach(button => button.classList.toggle('active', button === action)); const input=document.querySelector(`#form-${group}`); if(input) input.value=action.dataset.choiceValue; if(group==='platform') { const linkInput=document.querySelector('#form-platform-link'); if(linkInput) { linkInput.value=action.dataset.choicePlatformLink || ''; linkInput.dispatchEvent(new Event('input', {bubbles:true})); } } if(group==='updateRule') updateRuleVisibility(action.dataset.choiceValue); return; }
  if(type==='open-update-rule-picker') { const picker=document.querySelector('#schedule-picker'); const standard=document.querySelector('#standard-schedule-panel'); const custom=document.querySelector('#custom-schedule-panel'); const input=document.querySelector('#form-update-rule'); const date=document.querySelector('#form-update'); if(picker && input) { const meta={weekday:Number(document.querySelector('#form-update-weekday')?.value), monthday:Number(document.querySelector('#form-update-monthday')?.value), nth:Number(document.querySelector('#form-update-nth')?.value), intervalDays:Number(input.dataset.intervalDays)||1, customInterval:Number(input.dataset.customInterval)||1, customUnit:input.dataset.customUnit||'year', customLabel:input.dataset.customLabel||''}; standard.querySelector('.schedule-option-list').innerHTML=scheduleRuleOptions(input.value, date?.value || todayISO(), meta); standard.hidden=false; custom.hidden=true; picker.classList.add('is-open'); } return; }
  if(type==='close-update-rule-picker') { if(action.classList.contains('schedule-picker-backdrop') && e.target !== action) return; document.querySelector('#schedule-picker')?.classList.remove('is-open'); return; }
  if(type==='stop-update-rule-picker') return;
  if(type==='back-update-rule-picker') { document.querySelector('#standard-schedule-panel').hidden=false; document.querySelector('#custom-schedule-panel').hidden=true; return; }
  if(type==='select-update-rule') { const input=document.querySelector('#form-update-rule'); const rule=action.dataset.rule; if(!input) return; if(rule==='custom') { document.querySelector('#standard-schedule-panel').hidden=true; document.querySelector('#custom-schedule-panel').hidden=false; return; } input.value=rule; updateRuleMeta(); updateRuleVisibility(rule); document.querySelectorAll('#standard-schedule-panel [data-action="select-update-rule"]').forEach(option => option.classList.toggle('active', option === action)); document.querySelector('#schedule-picker')?.classList.remove('is-open'); return; }
  if(type==='save-custom-schedule') { const input=document.querySelector('#form-update-rule'); const interval=Math.max(1, Number(document.querySelector('#custom-interval')?.value) || 1); const unit=document.querySelector('#custom-frequency')?.value || 'year'; if(!input) return; input.value='custom'; input.dataset.customInterval=String(interval); input.dataset.customUnit=unit; input.dataset.intervalDays=String(unit==='day'?interval:unit==='week'?interval*7:1); input.dataset.customLabel=`每${interval}${customUnitLabel(unit)}`; updateRuleMeta(); updateRuleVisibility('custom'); document.querySelector('#schedule-picker')?.classList.remove('is-open'); document.querySelector('#standard-schedule-panel').hidden=false; document.querySelector('#custom-schedule-panel').hidden=true; return; }
  if(type==='form-rate') { const rect=action.getBoundingClientRect(); const base=Number(action.dataset.rating); const selected=e.clientX < rect.left + rect.width / 2 ? base - 0.5 : base; const input=document.querySelector('#form-rating'); if(input) input.value=selected; document.querySelectorAll('[data-action="form-rate"]').forEach(button => button.className=`rating-star ${ratingStarClass(selected, Number(button.dataset.rating))}`); return; }
  if(type==='clear-cover') { const input=document.querySelector('#form-cover-image'); if(input) { input.value=''; input.dispatchEvent(new Event('input', {bubbles:true})); } return; }
  if(type==='apply-cover-url') { const input=document.querySelector('#form-cover-image'); if(input) { input.value=input.value.trim(); input.dispatchEvent(new Event('input', {bubbles:true})); toast(input.value ? '已应用网络封面' : '请先粘贴图片地址'); } return; }
  if(type==='search-cover') { const title=document.querySelector('#form-title')?.value.trim() || ''; const creator=document.querySelector('#form-creator')?.value.trim() || ''; const query=encodeURIComponent(`${title} ${creator} 海报`); window.open(`https://cn.bing.com/images/search?q=${query}&form=HDRSC2&first=1`, '_blank', 'noopener'); return; }
  if(type==='add-custom-platform') { openCustomPlatformDialog(); return; }
  if(type==='close-custom-platform') { if(action.classList.contains('custom-platform-backdrop') && e.target !== action) return; document.querySelector('.custom-platform-backdrop')?.remove(); return; }
  if(type==='stop-custom-platform') return;
  if(type==='save-custom-platform') { const name=document.querySelector('#custom-platform-name')?.value.trim() || ''; const link=document.querySelector('#custom-platform-link')?.value.trim() || ''; if(!name) { toast('请填写平台名称'); return; } customPlatforms = [{name, link}, ...customPlatforms.filter(platform => platform.name !== name)]; saveCustomPlatforms(); const group=document.querySelector('#platform-choices'); const plus=group?.querySelector('.choice-add'); if(!group || !plus) return; group.querySelectorAll('[data-choice-group="platform"]').forEach(button => button.classList.remove('active')); group.querySelector('.custom-platform')?.remove(); const chip=document.createElement('button'); chip.className='choice-chip active custom-platform'; chip.type='button'; chip.dataset.action='select-choice'; chip.dataset.choiceGroup='platform'; chip.dataset.choiceValue=name; chip.dataset.choicePlatformLink=link; chip.textContent=name; group.insertBefore(chip, plus); const platformInput=document.querySelector('#form-platform'); const linkInput=document.querySelector('#form-platform-link'); if(platformInput) { platformInput.value=name; platformInput.dispatchEvent(new Event('input', {bubbles:true})); } if(linkInput) { linkInput.value=link; linkInput.dispatchEvent(new Event('input', {bubbles:true})); } document.querySelector('.custom-platform-backdrop')?.remove(); return; }
  if(type==='delete-custom-platform') { const name=document.querySelector('#custom-platform-name')?.value.trim() || ''; customPlatforms = customPlatforms.filter(platform => platform.name !== name); saveCustomPlatforms(); const group=document.querySelector('#platform-choices'); group?.querySelectorAll('[data-choice-group="platform"]').forEach(button => { if(button.dataset.choiceValue === name) button.remove(); else button.classList.remove('active'); }); const platformInput=document.querySelector('#form-platform'); const linkInput=document.querySelector('#form-platform-link'); if(platformInput && platformInput.value === name) platformInput.value=''; if(linkInput && platformInput?.value === '') { linkInput.value=''; linkInput.dispatchEvent(new Event('input', {bubbles:true})); } document.querySelector('.custom-platform-backdrop')?.remove(); toast('自定义平台已删除'); return; }
  if(type==='open-settings') { currentView='settings'; render(); }
  if(type==='open-detail') openDetail(action.dataset.id);
  if(type==='add-session') openSessionModal(action.dataset.id);
  if(type==='edit-work') { const w=getWork(action.dataset.id); if(w) openAddModal(w); }
  if(type==='delete-work') { const id=action.dataset.id; const work=getWork(id); if(!work) return; if(!window.confirm(`确定删除《${work.title}》吗？相关观看记录和更新安排也会删除。`)) return; state.works=state.works.filter(item => item.id !== id); state.events=state.events.filter(event => event.workId !== id); state.schedules=state.schedules.filter(schedule => schedule.workId !== id); saveData(); closeModal(); render(); toast('作品已删除'); }
  if(type==='advance') advance(action.dataset.id, Boolean(action.closest('.modal')));
  if(type==='decrement') decrement(action.dataset.id, Boolean(action.closest('.modal')));
  if(type==='rate-work') { const rect = action.getBoundingClientRect(); const base = Number(action.dataset.rating); const selected = e.clientX < rect.left + rect.width / 2 ? base - 0.5 : base; rateWork(action.dataset.id, selected); }
  if(type==='toggle-episode') toggleEpisode(action.dataset.id,action.dataset.episode, Boolean(action.closest('.modal')));
  if(type==='close-modal') { const restoreId = action.dataset.restoreDetail; closeModal(); if (restoreId) openDetail(restoreId); return; }
  if(type==='toggle-filter') document.querySelector('#filter-drawer').classList.toggle('is-open');
  if(type==='toggle-view') { libraryViewMode = ({cover:'list', list:'compact', compact:'cover'})[libraryViewMode] || 'cover'; saveLibraryViewMode(); renderLibrary(); hydrateIcons(); }
  if(type==='clear-filter') { libraryStatus='all'; libraryQuery=''; document.querySelector('#global-search').value=''; document.querySelector('#library-search').value=''; document.querySelector('#platform-filter').value='all'; renderLibrary(); }
  if(type==='prev-month') { calendarDate.setMonth(calendarDate.getMonth()-1); renderCalendar(); }
  if(type==='next-month') { calendarDate.setMonth(calendarDate.getMonth()+1); renderCalendar(); }
  if(type==='today') { const now=parseISODate(todayISO()); calendarDate=new Date(now.getFullYear(),now.getMonth(),1); renderCalendar(); }
  if(type==='export-data') exportData();
  if(type==='import-data') importData();
});

document.querySelector('#global-search').addEventListener('input', e => { libraryQuery=e.target.value; if(libraryQuery && currentView!=='library'){currentView='library'; render();} else if(currentView==='library') renderLibrary(); });
document.querySelector('#library-search').addEventListener('input', e => { libraryQuery=e.target.value; renderLibrary(); });
document.addEventListener('submit', e => { if (e.target.id !== 'cliff-search-form') return; e.preventDefault(); const source=e.target.dataset.importPlatform || 'cliff'; const mode=e.target.dataset.mode || 'import'; source==='novelaplay' ? searchNovelaplayWorks(document.querySelector('#cliff-search-input')?.value, mode) : source==='hitwo' ? searchHitwoWorks(document.querySelector('#cliff-search-input')?.value, mode) : searchCliffWorks(document.querySelector('#cliff-search-input')?.value, mode); });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.target.id !== 'cliff-work-url') return; e.preventDefault(); const form=document.querySelector('#cliff-search-form'); const urlBtn=document.querySelector('[data-action="import-platform-url"]'); const source=form?.dataset.importPlatform || urlBtn?.dataset.platform || 'cliff'; if((form?.dataset.mode || urlBtn?.dataset.mode) === 'monitor') { source==='youtube' ? addMonitor('youtube', e.target.value) : source==='novelaplay' ? addMonitor('novelaplay', novelaplayIdFromUrl(e.target.value)) : source==='hitwo' ? handleHitwoUrl(e.target.value, 'monitor') : addMonitor('cliff', cliffSlugFromUrl(e.target.value)); } else { source==='novelaplay' ? importNovelaplayWork(novelaplayIdFromUrl(e.target.value)) : source==='hitwo' ? handleHitwoUrl(e.target.value, 'import') : importCliffWork(cliffSlugFromUrl(e.target.value)); } });
document.querySelector('#platform-filter').addEventListener('change', renderLibrary);
document.querySelector('#sort-filter').addEventListener('change', renderLibrary);
document.querySelector('#import-file').addEventListener('change', e => { const file=e.target.files[0]; if(!file)return; const reader=new FileReader(); reader.onload=()=>{try{const next=JSON.parse(reader.result);if(!Array.isArray(next.works)||!Array.isArray(next.events)) throw new Error();state=next;saveData();render();toast('数据导入成功');}catch{toast('导入失败，请检查 JSON 文件');}}; reader.readAsText(file); e.target.value=''; });
document.querySelector('#theme-select').addEventListener('change', e => { document.body.dataset.theme=e.target.value; localStorage.setItem('jiji-theme',e.target.value); });
document.querySelector('#quick-record-toggle').addEventListener('change', e => { try { localStorage.setItem(QUICK_RECORD_STORAGE_KEY, e.currentTarget.checked ? '1' : '0'); } catch {} toast(e.currentTarget.checked ? '已开启快速记录' : '已关闭快速记录'); });
document.addEventListener('keydown', e => { if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector('#global-search').focus();} if(e.key==='Escape') closeModal(); const brand=e.target.closest('[data-action="app-brand"]'); if(brand && (e.key==='Enter' || e.key===' ')){e.preventDefault();brand.click();} const listsRow=e.target.closest('.lists-setting-row'); if(listsRow && (e.key==='Enter' || e.key===' ')){e.preventDefault();listsRow.click();} const releaseCard=e.target.closest('.release-history-card'); if(releaseCard && (e.key==='Enter' || e.key===' ')){e.preventDefault();releaseCard.click();} const card=e.target.closest('.continue-card, .library-card[data-action="open-detail"]'); if(card && e.target===card && (e.key==='Enter' || e.key===' ')){e.preventDefault();openDetail(card.dataset.id);} });

let lastScrollY = window.scrollY;
let scrollFrame = false;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = true;
  window.requestAnimationFrame(() => {
    const currentScrollY = window.scrollY;
    const floatingAdd = document.querySelector('.floating-add');
    if (floatingAdd) {
      if (currentScrollY > lastScrollY + 4 && currentScrollY > 36) floatingAdd.classList.add('is-hidden');
      if (currentScrollY < lastScrollY - 4 || currentScrollY <= 12) floatingAdd.classList.remove('is-hidden');
    }
    lastScrollY = currentScrollY;
    scrollFrame = false;
  });
}, {passive: true});

let homeCalendarTouchStartX = 0;
let homeCalendarPointerStartX = 0;
let homeCalendarLastSwipeAt = 0;
document.querySelector('#home-week')?.addEventListener('touchstart', event => {
  homeCalendarTouchStartX = event.changedTouches[0]?.clientX || 0;
}, {passive: true});
document.querySelector('#home-week')?.addEventListener('touchend', event => {
  const endX = event.changedTouches[0]?.clientX || 0;
  const deltaX = endX - homeCalendarTouchStartX;
  if (Math.abs(deltaX) < 36) return;
  if (Date.now() - homeCalendarLastSwipeAt < 250) return;
  homeCalendarLastSwipeAt = Date.now();
  homeCalendarOffset += deltaX < 0 ? 1 : -1;
  renderHomeCalendar();
}, {passive: true});
document.querySelector('#home-week')?.addEventListener('pointerdown', event => {
  homeCalendarPointerStartX = event.clientX;
}, {passive: true});
document.querySelector('#home-week')?.addEventListener('pointerup', event => {
  const deltaX = event.clientX - homeCalendarPointerStartX;
  if (Math.abs(deltaX) < 36 || Date.now() - homeCalendarLastSwipeAt < 250) return;
  homeCalendarLastSwipeAt = Date.now();
  homeCalendarOffset += deltaX < 0 ? 1 : -1;
  renderHomeCalendar();
}, {passive: true});

const storedTheme=localStorage.getItem('jiji-theme'); if(storedTheme){document.body.dataset.theme=storedTheme;document.querySelector('#theme-select').value=storedTheme;}
render();
const hasSharedList = location.hash.startsWith('#list=');
if (hasSharedList) { try { const sharedCode = decodeURIComponent(location.hash.slice(6)); history.replaceState(null, '', `${location.pathname}${location.search}`); window.setTimeout(() => renderListImport(sharedCode), 0); } catch { toast('分享链接无效'); } }
window.setTimeout(() => { if (!hasSharedList) checkForAppUpdate(); }, 900);
window.setTimeout(() => checkMonitors(), 600);
window.setInterval(() => checkMonitors(), MONITOR_CHECK_INTERVAL);
// Release notes are kept available for future use, but are not shown
// automatically to new users.
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
