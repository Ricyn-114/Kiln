import { registry, registryMap, type RegistryItem } from "@/registry/manifest";
import { pieceText } from "@/registry/manifest/pieces";
import { categoryZh, itemZh } from "@/site/i18n/catalog-zh";

export type ShelfKind = "ui" | "motion" | "background" | "block" | "discover" | "saved" | "recent";

// Each desktop row balances one tactile control, one typographic specimen or
// tool, and a different interaction. Entries are never repeated within a round.
const picks = [
  "image-compare", "foundry-menu", "focus-timer",
  "split-bill", "trail-tabs", "product-card",
  "metro-strip", "glyph-bank", "cover-reel",
  "project-menu", "split-view", "courier-sidebar",

  "spring-press", "type-list", "talk-times",
  "range-calendar", "spotlight-card", "reed-glass",
  "switch", "palette-book", "city-ranks",
  "code-input", "elevation", "draggable-list",

  "tilt-card", "layout-tabs", "silk-lines",
  "text-scramble", "event-ticket", "text-reveal",
  "activity-card", "dusk-print", "slider",
  "progress", "marquee", "dock",

  "photo-journal", "lamp-store",
  "price-range", "wind-field", "book-shelf",
  "number-ticker", "file-drop", "print-orbit",
];
const available = registry.filter(item => ["ui","motion","background","block"].includes(item.kind));
const order = new Set([...picks, ...available.map(item => item.name)]);
export const collection = Array.from(order, name => registryMap[name]).filter(item=>item && available.includes(item));
export const batchSize = 12;
export const batchCount = Math.ceil(collection.length / batchSize);

export function batchAt(position: number, items = collection) {
  const count=Math.max(1,Math.ceil(items.length/batchSize));
  const batch = Number.isFinite(position) ? Math.max(0, Math.floor(position)) % count : 0;
  const start = batch * batchSize;
  return {
    batch, count,
    size: Math.min(batchSize, items.length - start),
    items: [...items.slice(start), ...items.slice(0, start)],
  };
}

export function libraryOf(item:RegistryItem) {
  return item.credits?.find(c=>c.relation==="uses");
}

const aliases: Record<string, string> = {
  "layout-tabs": "标签切换 时间 城市 时钟 东京 时区 旅行 clock time tabs",
  "number-ticker": "数字 计数器 计步 步数 滚动统计 counter",
  progress: "加载 进度条 露营车 播放进度 车 camper",
  "text-scramble": "翻牌 车站 车次 解码 目的地 station",
  marquee: "邮戳 邮票 滚动循环 stamp marquee",
  "context-menu": "图片 照片 翻转 滤镜 右键 相片",
  "spotlight": "光斑 光晕 灯光 pointer",
  "sheet": "侧滑 抽屉面板 drawer 行距 阅读设置",
  magnetic: "爱心 点赞 磁吸 like heart",
  "spotlight-card": "光照 唱片 黑胶 vinyl record",
  slider: "字号 滑块 字体 font",
  button: "按钮 流光 微光 光晕 玻璃 描边 shimmer glow beam glass",
  sidebar: "侧栏 边栏 左栏 折叠菜单",
  dock: "程序坞 启动栏 磁吸 放大 桌面 工具栏",
  "product-card": "台灯 购物 商城 电商 产品详情",
  "code-input": "短信 身份验证 登陆 登录",
  "file-search": "快捷面板 文件检索",
  "spring-press": "弹性按键 键盘 媒体 控制器 播放 spring keys",
  switch: "昼夜开关 日夜 亮暗 白天 黑夜 切换 day night",
  "text-reveal": "流动文字 流光 文字显现 波纹 flow typography",
  "tilt-card": "倾斜票根 车票 票券 门票 ticket",
  "draggable-list": "拖动排序 播放列表 拖放 歌单 音乐 drag playlist",
  "command-palette": "全局搜索 快捷指令",
  dialog: "对话框 模态框 相册 重命名 modal",
  "settings-center": "设置页 偏好设置", input: "输入 搜索框 表单",
};

const sectionNames: Record<string, string> = {
  motion: "交互动效 motion", ui: "UI 组件", background: "视觉背景 background", block: "页面模板 template",
};

const normalized = (text: string) => text.normalize("NFKC").toLowerCase().trim().replace(/[_.-]+/g, " ");
const words = (text: string) => normalized(text).split(/\s+/).filter(Boolean);

// One ranking model for the gallery and the command menu. Multiword queries
// must match each word. Keep literal package names ahead of descriptive text.
export function searchScore(value: string, query: string) {
  const key = normalized(query);
  if (!key) return 1;
  const pieces = words(key);
  const includes = (text:string) => pieces.every(word => text.includes(word));
  const item = Object.hasOwn(registryMap,value) ? registryMap[value] : null;
  if (!item) {
    const text = normalized(value);
    return text===key ? 1 : includes(text) ? .77 : 0;
  }
  const titles = [item.name,item.title,displayTitle(item),itemZh[item.name]?.title,...(specimenNames[item.name] ?? []),
    ...(item.exports ?? []),...(item.credits ?? []).map(c => c.name)].filter((v): v is string => !!v).map(normalized);
  if (titles.includes(key)) return 1;
  if (titles.some(title => title.startsWith(key))) return .96;
  if (titles.some(title => title.includes(key))) return .91;
  const tags = normalized([item.category, categoryZh[item.category], sectionNames[item.kind],
    aliases[value], ...(item.tags ?? []), ...(item.dependencies ?? [])].join(" "));
  const meta = titles.join(" ")+" "+tags;
  if (includes(meta)) return .84;
  return includes(meta+" "+normalized(item.description+" "+(itemZh[value]?.description ?? ""))) ? .5 : 0;
}

export function rankedMatches(items: RegistryItem[], query: string) {
  if (!query.trim()) return items;
  return items.map(item=>({item,score:searchScore(item.name,query)})).filter(hit=>hit.score>0)
    .sort((a,b)=>b.score-a.score).map(hit=>hit.item);
}

export const specimenNames: Record<string, [string, string]> = {
  label: ["表单字段", "Form fields"],
  "settings-center": ["桌面设置", "Preferences"],
  "analytics-dashboard": ["数据面板", "Analytics"],
  "product-landing": ["产品主页", "Product page"],
  "project-tracker": ["项目看板", "Project tracker"],
  "ai-workspace": ["对话工作台", "Chat workspace"],
  slider: ["字号调节", "Type scale"],
  starfield: ["星空穿梭", "Starfield"],
  progress: ["露营进度条", "Trip progress"],
  dock: ["磁吸程序坞", "Magnifying dock"],
  "spring-press": ["弹性按键", "Spring keys"],
  "text-reveal": ["流动文字", "Flowing type"],
  "draggable-list": ["拖拽排序", "Drag to reorder"],
  switch: ["昼夜开关", "Day & night"],
  "tilt-card": ["倾斜票根", "Tilt ticket"],
  "layout-tabs": ["滑动标签", "Sliding tabs"],
  "spotlight-card": ["唱片聚光", "Spotlight vinyl"],
  "number-ticker": ["滚动数字", "Number ticker"],
  "text-scramble": ["翻牌文字", "Scramble text"],
  marquee: ["邮票跑马灯", "Stamp marquee"],
};

const displayNames: Record<string,string> = {
  "focus-timer":"Focus Dial", "project-menu":"Folders", "image-compare":"Before & After",
  "cover-reel":"Poster Reel","product-card":"Pico Lamp","range-calendar":"Date Range",
  "palette-book":"Swatches","code-input":"Passcode","event-ticket":"Event Pass","activity-card":"Reading Log",
  "task-inbox":"Inbox","book-shelf":"Bookshelf","note-pad":"Sticky Notes",
  "text-reveal":"Liquid Type", "draggable-list":"Play Queue", "tilt-card":"Tilt Ticket",
  "spring-press":"Spring Keys","text-scramble":"Departures","magnetic":"Magnetic Heart",
  "spotlight-card":"Vinyl","number-ticker":"Step Counter", "layout-tabs":"World Clock",
  "cursor-grid":"Cursor Grid", "fluid-waves":"Fluid Waves", "slider":"Type Scale",
  "progress":"Road Trip", "switch":"Day & Night","marquee":"Postmarks","dock":"App Dock",
  "photo-journal":"Offprint","lamp-store":"Lume",
};
export const displayTitle = (item:RegistryItem) => displayNames[item.name] ?? item.title;
export function shelfTitle(item:RegistryItem, lang:"zh"|"en") {
  if (lang==="en") return displayTitle(item);
  return specimenNames[item.name]?.[0] ?? itemZh[item.name]?.title ?? item.title;
}

const gestures: Record<string, [string, string]> = {
  "lamp-store": ["开灯、选色或加购", "Try the lamp or shop"],
  "photo-journal": ["翻阅手记", "Browse and read"],
  "project-tracker": ["试建任务", "Add a task"],
  "analytics-dashboard": ["切换时段", "Change range"],
  "settings-center": ["切换选项", "Edit settings"],
  portfolio: ["筛选作品", "Filter work"],
  "ai-workspace": ["切换会话", "Try a thread"],
  "product-landing": ["上下滚动", "Scroll inside"],
  dock: ["划过图标", "Hover over icons"],
  "spring-press": ["按一下试试", "Press a key"],
  "text-reveal": ["点击换词", "Click to change"],
  "draggable-list": ["拖动换顺序", "Drag a track"],
  switch: ["点一下换昼夜", "Toggle the sky"],
  "tilt-card": ["点击盖章", "Click to stamp"],
  button: ["左右换样式", "Browse styles"],
  particles: ["移动鼠标", "Move your mouse"],
  slider: ["拖动调字号", "Drag to resize"],
  "cursor-grid": ["划过点亮", "Hover to light up"],
  magnetic: ["靠近爱心", "Hover the heart"],
  "spotlight-card": ["划过唱片", "Move for light"],
  "layout-tabs": ["切换城市", "Pick a city"],
  "text-scramble": ["点看下一班", "Next train"],
  marquee: ["点击盖邮戳", "Click to stamp"],
  input: ["输入城市名", "Type a city"],
  "context-menu": ["右键编辑", "Right-click"],
  "command-palette": ["输入找开关", "Find a switch"],
  "scroll-progress": ["在框内滚动", "Scroll inside"],
  expandable: ["点击读信", "Open the note"],
  "number-ticker": ["点按计步", "Add steps"],
  progress: ["拖动露营车", "Drag the van"],
  "dropdown-menu": ["点击排序", "Sort entries"],
  tooltip: ["悬停看提示", "Hover for tips"],
  "spotlight": ["移动鼠标", "Move your mouse"],
  "sheet": ["调整行距", "Try line height"],
};

export function gesture(name: string, lang: "zh" | "en") {
  return (pieceText[name]?.gesture ?? gestures[name])?.[lang === "zh" ? 0 : 1];
}
