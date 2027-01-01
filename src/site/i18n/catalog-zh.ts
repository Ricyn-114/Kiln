import { pieceText } from "../../registry/manifest/pieces";

export interface ThemeZh {
  name: string;
  tagline: string;
  description: string;
  principles: string[];
  tags: string[];
}

export const themeZh: Record<string, ThemeZh> = {
  paper: {
    name: "纸墨 Paper",
    tagline: "克制的编辑排版，暖纸配朱砂点缀。",
    description:
      "适合阅读器、文档站、写作与内容型产品的安静主题。采用暖色纸张中性底、单一朱砂强调色、高对比衬线标题搭配无衬线正文，靠细线和留白而非重阴影建立层次。",
    principles: [
      "用字体层级撑起结构：衬线体做标题，无衬线体做所有交互元素。",
      "克制使用朱砂强调色——每屏只保留一个主操作、链接和聚焦态。",
      "优先用 1px 细线和留白，而不是到处堆阴影卡片。",
      "保持表面不透明，不滥用毛玻璃和发光效果。",
    ],
    tags: ["浅色优先", "编辑风", "衬线体", "极简"],
  },
  graphite: {
    name: "石墨 Graphite",
    tagline: "高密度、精准克制，为重度工具而生。",
    description:
      "偏暗色优先的专业生产力风格，参考现代 Issue 追踪器与效率工具。紧凑密度、小圆角、半透明细边框与带顶部高光的利落阴影，靛蓝色只用于聚焦和核心操作。",
    principles: [
      "信息密度优先：13–14px 界面字号、紧凑行高、随处可见的快捷键提示。",
      "边框采用半透明白/黑叠加，在任何背景层上都自然贴合。",
      "暗色模式下层级由 1px 轮廓 + 轻阴影 + 顶部内高光共同构成。",
      "靛蓝仅用于主操作、选中态与聚焦态，状态反馈交给语义色。",
    ],
    tags: ["暗色优先", "生产力", "高密度", "专业工具"],
  },
  aurora: {
    name: "极光玻璃 Aurora",
    tagline: "悬浮在流动色彩之上的磨砂层次。",
    description:
      "以半透明毛玻璃材质为核心的主题，表面漂浮在缓慢流动的极光背景之上。大圆角、柔和边缘高光与紫青双色搭配，适合 AI 助手、消费级应用和视觉发布页。",
    principles: [
      "内容放在带 material 磨砂的容器里，并搭配有色彩层次的背景，避免在纯白上用毛玻璃。",
      "保证玻璃上的文字高对比度，必要时提高表面不透明度。",
      "大圆角（16–24px）配合柔和扩散阴影，避免生硬折线。",
      "紫色负责交互操作，青色负责数据与视觉点缀。",
    ],
    tags: ["毛玻璃", "鲜明", "消费级", "AI 应用"],
  },
  swiss: {
    name: "瑞士网格 Swiss",
    tagline: "网格、分割线、信号红，去繁就简。",
    description:
      "将国际主义平面设计风格落到软件界面：纯黑白底色、高饱和信号红、紧凑厚重的无衬线标题和大幅字号反差。零圆角、零阴影，靠严格对齐与线条撑起秩序。",
    principles: [
      "靠字号和字重反差建立层次，标题醒目紧凑。",
      "严格对齐网格，用通栏细线分隔内容区块。",
      "零圆角、零阴影，悬停采用反色或下划线，不做发光。",
      "信号红只做关键提示，每屏尽量只出现一处。",
    ],
    tags: ["浅色优先", "排版导向", "网格", "极简"],
  },
  brutal: {
    name: "粗野主义 Brutal",
    tagline: "粗黑描边、硬偏移阴影，直给不客气。",
    description:
      "有秩序感的新粗野主义：2px 实心描边、纯色硬偏移阴影、荧光黄强调色和几何无衬线字体。交互反馈非常物理——按钮按下时会直接压进阴影里，适合独立产品与创意工具。",
    principles: [
      "每个容器都有清晰的 2px 实线描边。",
      "层级用实心偏移硬阴影表达，按压态向阴影方向位移。",
      "全部使用纯色填充，不用渐变、模糊和半透明。",
      "亮黄用于主按钮，粉色做趣味点缀，正文保持纯黑高可读。",
    ],
    tags: ["强辨识", "趣味", "扁平", "独立产品"],
  },
  terminal: {
    name: "终端磷光 Terminal",
    tagline: "黑底荧光绿，全站等宽字符到底。",
    description:
      "致敬 CRT 终端与 TUI 界面的开发者主题。零圆角、零阴影、全等宽字体和全大写标签，用磷光绿标识运行与选中状态，适合 CLI 控制台、日志面板和 Agent 终端。",
    principles: [
      "所有文案使用等宽字体，按字符网格对齐排版。",
      "不设圆角和阴影，通过边框与反显区分状态。",
      "磷光绿代表实时/激活状态，语义色参考 ANSI 配色。",
      "优先使用字符提示（›、[x]、▌）而非花哨装饰图标。",
    ],
    tags: ["暗色优先", "等宽字体", "开发者", "复古"],
  },
  noir: {
    name: "黑金画报 Noir",
    tagline: "丝绒黑底配象牙衬线，低调克制的质感。",
    description:
      "偏画报与高端展示风格：暖调深黑底、象牙白文字、香槟金细节点缀，搭配高对比 Cormorant Garamond 标题和宽字距小标签，动效舒缓沉稳，适合作品集与品牌官网。",
    principles: [
      "大号衬线标题搭配充裕行距与留白，让版面呼吸。",
      "辅助标签小号大写并拉开字距。",
      "金色只做细线、小图标和单一主按钮点缀，不大面积铺底。",
      "动效偏慢且柔顺（400ms+），不做弹跳。",
    ],
    tags: ["暗色优先", "质感", "衬线体", "作品集"],
  },
  moss: {
    name: "苔原自然 Moss",
    tagline: "有机舒缓、低饱和度的自然纸感。",
    description:
      "温润自然的配色体系：浅鼠尾草纸底、深林墨字、苔藓绿主色搭配陶土橙辅色，配以优雅的斜体衬线标题与柔和圆角，适合笔记、知识库和慢节奏效率应用。",
    principles: [
      "采用自然低饱和色板，避免纯黑、纯白与刺眼霓虹。",
      "衬线体做标题（适合斜体强调），柔和无衬线做界面正文。",
      "暖调轻阴影配 12px 圆角，表面像厚卡纸一样温润。",
      "动效节奏从容，轻缓渐显。",
    ],
    tags: ["浅色优先", "有机", "舒缓", "衬线体"],
  },
  clay: {
    name: "软陶黏土 Clay",
    tagline: "圆润蓬松、有触感的轻立体界面。",
    description:
      "亲和力拉满的消费级视觉风格：带顶部内高光的软塑表面、超大圆角、圆润无衬线字体与珊瑚粉/青绿配色，动效带有轻快弹性，适合生活工具与消费级 App。",
    principles: [
      "表面呈现柔和塑形感：顶部内高光 + 轻柔投影，弱化硬边框。",
      "全面大圆角（20px+）并留足内边距。",
      "优先用弹簧物理动画，交互带一点轻盈回弹。",
      "珊瑚色用于主操作，青色用于次级高亮，背景偏柔和粉彩。",
    ],
    tags: ["柔和", "大圆角", "亲和", "消费级"],
  },
  retro: {
    name: "经典白金 Platinum",
    tagline: "复刻 90 年代经典桌面系统的精致质感。",
    description:
      "向经典桌面操作系统致敬：白金灰面板、按下会真实凹陷的立体斜角边框、像素风标题字体与皇家蓝选中条，适合桌面工具、独立游戏和怀旧小软件。",
    principles: [
      "控件自带 1px 立体凸起斜角，按下或凹槽态自动翻转成内凹。",
      "窗体风格标题栏配像素标题与 2px 极小圆角。",
      "选中状态直接用实心皇家蓝配白字，不搞柔和半透明。",
      "即时线性反馈，不做现代弹簧回弹。",
    ],
    tags: ["桌面端", "复古", "立体斜角", "像素风"],
  },
};

export const categoryZh: Record<string, string> = {
  Cards: "卡片", Lists: "列表", Tools: "工具",
  All: "全部",
  Actions: "操作按钮",
  Inputs: "表单输入",
  Display: "数据展示",
  Feedback: "反馈与加载",
  Navigation: "导航与结构",
  Overlays: "弹窗与菜单",
  Gradients: "渐变氛围",
  "Grids & Textures": "网格与纹理",
  Interactive: "鼠标光影",
  "Canvas & WebGL": "Canvas / WebGL",
  Entrances: "入场动效",
  Pointer: "指针交互",
  "Micro-interactions": "微交互",
  Layout: "布局过渡",
  Typography: "文字动效",
  Transitions: "页面转场",
  Gestures: "手势拖拽",
  "AI Apps": "AI 应用",
  Productivity: "效率工具",
  Data: "数据面板",
  Desktop: "桌面应用",
  Marketing: "产品官网",
  Editorial: "内容出版",
  Commerce: "电商",
  Personal: "个人站点",
  Foundation: "基础核心",
};

export const itemZh: Record<string, { title: string; description: string }> = {
  ...pieceText,
  // UI
  button: {
    title: "按钮 Button",
    description: "可选主按钮、描边、流光、微光、玻璃等 11 种样式。支持图标、加载状态和 asChild 组合。",
  },
  input: {
    title: "输入框与搜索框",
    description: "包含单行输入框、多行文本域和带清除按钮/快捷键提示的搜索框，支持前后置图标和错误校验状态。",
  },
  select: {
    title: "下拉选择器 Select",
    description: "基于 Radix Select 的无障碍下拉选择菜单，支持分组、标签、键盘导航与输入定位。",
  },
  combobox: {
    title: "搜索选择框 Combobox",
    description: "基于 Radix Popover 与 cmdk 的可搜索下拉选择器，支持模糊匹配、选项说明和键盘导航。",
  },
  switch: {
    title: "开关 Switch",
    description: "即时生效的二元切换开关，适合设置项和工具栏状态控制。",
  },
  checkbox: {
    title: "复选框与单选组",
    description: "支持半选（indeterminate）状态的复选框以及单选组，完整支持键盘空格与方向键切换。",
  },
  slider: {
    title: "滑块 Slider",
    description: "单滑块或双滑块区间选择器，适合调节透明度、圆角、缩放比例或价格区间。",
  },
  label: {
    title: "表单标签与字段容器",
    description: "带无障碍关联的 Label 与结构化 Field 容器，统一管理标题、辅助提示和错误文案。",
  },
  card: {
    title: "卡片 Card",
    description: "通用内容承载容器，提供默认、抬升、毛玻璃、内凹和描边五种表面变体，支持可点击悬停态。",
  },
  badge: {
    title: "徽章 Badge",
    description: "紧凑的状态标签，内置中性、强调、实心及成功/警告/危险/信息语义色，可选配状态圆点。",
  },
  avatar: {
    title: "头像 Avatar",
    description: "支持图片失败自动回退首字母、在线状态角标，以及叠放头像组 AvatarGroup。",
  },
  separator: {
    title: "分割线 Separator",
    description: "水平或垂直细分割线，支持在中间嵌入小标题文字。",
  },
  kbd: {
    title: "快捷键帽 Kbd",
    description: "带主题边框与轻立体感的键盘按键标签，用于菜单与搜索框提示快捷键。",
  },
  table: {
    title: "数据表格 Table",
    description: "响应式表格组件，具备清晰的表头区分、行悬停反馈和等宽数字排版支持。",
  },
  "empty-state": {
    title: "空状态 Empty State",
    description: "用于无数据、空列表或无搜索结果场景的占位容器，包含图标、标题、说明和操作区。",
  },
  alert: {
    title: "提示横幅 Alert",
    description: "内联状态提示框，支持中性、信息、成功、警告和危险五种语义样式。",
  },
  progress: {
    title: "进度条与进度环",
    description: "包含线性进度条（确定/不确定加载态）和 SVG 环形进度指示器 ProgressRing。",
  },
  skeleton: {
    title: "骨架屏 Skeleton",
    description: "数据加载占位块，支持流光扫过（shimmer）与柔和脉冲两种动画。",
  },
  spinner: {
    title: "加载动画 Spinner",
    description: "极简 SVG 旋转加载器与三点呼吸指示器，适合按钮和行内异步状态。",
  },
  toast: {
    title: "轻提示通知 Toast",
    description: "零额外依赖的命令式通知队列（toast()），支持语义色、操作按钮和自动消失。",
  },
  tabs: {
    title: "标签页 Tabs",
    description: "基于 Radix Tabs 的无障碍标签切换器，提供分段式、下划线式和胶囊式三种风格。",
  },
  accordion: {
    title: "折叠面板 Accordion",
    description: "纵向手风琴折叠组件，适合常见问题、筛选分组和属性检查器。",
  },
  breadcrumb: {
    title: "面包屑 Breadcrumb",
    description: "清晰的层级路径导航，适合文档站、文件浏览器和多级设置页。",
  },
  pagination: {
    title: "分页器 Pagination",
    description: "页码过多时自动折叠省略号的紧凑分页条。",
  },
  sidebar: {
    title: "可折叠侧边栏 Sidebar",
    description: "应用级左侧导航栏，支持一键折叠为图标窄栏、分组标题、高亮激活态与角标计数。",
  },
  dialog: {
    title: "弹窗 Dialog",
    description: "无障碍模态对话框，自动锁定焦点、支持遮罩点击与 ESC 键关闭。",
  },
  "alert-dialog": {
    title: "确认弹窗 Alert Dialog",
    description: "基于 Radix AlertDialog 的危险操作确认框，阻断外部点击关闭并要求用户明确确认或取消。",
  },
  sheet: {
    title: "侧边抽屉 Sheet",
    description: "从右、左或底部滑出的面板，适合属性检查器、详情抽屉和移动端菜单。",
  },
  popover: {
    title: "气泡浮层 Popover",
    description: "锚定在触发元素旁的富内容浮层，适合筛选面板、颜色选择和快捷表单。",
  },
  tooltip: {
    title: "文字提示 Tooltip",
    description: "高对比度悬停/聚焦提示，适合图标按钮和截断文本补充说明。",
  },
  "dropdown-menu": {
    title: "下拉菜单 Dropdown",
    description: "功能完整的操作菜单，支持图标、快捷键提示、勾选项、分组和危险操作项。",
  },
  "context-menu": {
    title: "右键菜单 Context Menu",
    description: "桌面级右键上下文菜单，适合画布、表格行和文件列表交互。",
  },
  "command-palette": {
    title: "命令面板 Command Palette",
    description: "基于 cmdk 的模糊搜索命令启动器，专为键盘流和效率型应用打造。",
  },

  // Backgrounds
  aurora: { title: "极光流云 Aurora", description: "由当前主题双强调色驱动的柔和流动极光，与毛玻璃表面绝配。" },
  "mesh-gradient": { title: "弥散网格渐变", description: "融合主题主色、辅色与语义色的多点大气弥散渐变背景。" },
  "soft-blobs": { title: "柔和色团 Blobs", description: "缓慢漂浮的有机柔光色团，适合软陶风格与消费级落地页。" },
  "radial-glow": { title: "径向辉光", description: "聚焦于顶部、中心或底部的克制光晕，提升 Hero 层次不抢戏。" },
  "dot-grid": { title: "点阵网格 Dot Grid", description: "带可选边缘渐隐的精密点阵背景，适合技术仪表盘和画布工具。" },
  "line-grid": { title: "建筑方格 Line Grid", description: "利落的等距线条网格，适合粗野主义、蓝图和工程类页面。" },
  "swiss-grid": { title: "瑞士分栏网格", description: "国际主义平面分栏辅助线，可选配横向信号强调线。" },
  "paper-grain": { title: "纸张噪点 Grain", description: "程序化 SVG 分形噪点纹理，让扁平纯色背景拥有真实纸张质感。" },
  scanlines: { title: "CRT 扫描线", description: "细腻的横向荧光扫描线与四角暗角，为终端和复古面板增添氛围。" },
  dither: { title: "像素抖动 Dither", description: "经典的 1-bit 棋盘格、斜纹或点阵抖动图案。" },
  topography: { title: "等高线地形", description: "无缝矢量地形等高线，适合自然风、知识库和户外品牌页面。" },
  spotlight: { title: "鼠标聚光灯", description: "跟随指针平滑移动的柔和径向光池。" },
  "cursor-grid": { title: "指针点亮网格", description: "鼠标划过时在局部点亮主题强调色线条的交互网格。" },
  starfield: { title: "星空穿梭 (Canvas)", description: "Canvas 2D 透视星空，离屏或开启减少动态时自动暂停。" },
  particles: { title: "粒子连线网络 (Canvas)", description: "带距离连线与鼠标排斥交互的 Canvas 2D 粒子星座。" },
  "fluid-waves": { title: "流体丝绸 (WebGL)", description: "实时 GLSL 着色器流体波纹，自动采样当前主题背景与双强调色。" },
  "matrix-rain": { title: "磷光代码雨 (Canvas)", description: "使用当前主题强调色渲染的等宽字符矩阵雨。" },

  // Motion
  "fade-in": { title: "方向渐显 Fade In", description: "支持上下左右位移与柔和去模糊的视口入场揭示动效。" },
  "stagger-list": { title: "列表交错入场", description: "让列表、网格和信息流条目按可调间隔依次错峰出现。" },
  magnetic: { title: "磁吸按钮 Magnetic", description: "指针靠近时产生微妙弹簧吸附感，适合核心按钮与图标。" },
  "tilt-card": { title: "3D 倾斜卡片", description: "跟随指针产生 3D 透视倾角，附带柔和镜面高光扫过。" },
  "spotlight-card": { title: "聚光悬停卡片", description: "悬停时在卡片表面投射跟随鼠标的主题色柔光。" },
  "spring-press": { title: "弹性按压 Spring Press", description: "悬停微抬、按下回弹的物理微交互包装器。" },
  expandable: { title: "平滑展开收起", description: "带高度过渡与箭头旋转的流畅折叠面板。" },
  "layout-tabs": { title: "共享元素滑块 Tabs", description: "利用 Motion layoutId 实现弹簧滑块在标签间丝滑滑动。" },
  "number-ticker": { title: "数字滚动 Ticker", description: "基于弹簧物理插值的等宽数字跳动器，适合 KPI 数据卡片。" },
  "text-reveal": { title: "逐词标题揭示", description: "按词从基线遮罩依次滑出的编辑风标题动画。" },
  "text-scramble": { title: "字符解码 Scramble", description: "挂载或悬停时触发的等宽字符随机解码动效。" },
  marquee: { title: "无缝跑马灯 Marquee", description: "带左右渐隐遮罩和悬停暂停的无限滚动条。" },
  "scroll-progress": { title: "滚动阅读进度条", description: "弹簧平滑的顶部/容器内阅读进度指示条。" },
  "page-transition": { title: "页面视图转场", description: "基于 AnimatePresence 的平滑淡入、滑动或微缩视图切换。" },
  "draggable-list": { title: "拖拽排序列表", description: "支持鼠标与触屏的顺滑拖拽重排列表。" },
  dock: { title: "仿桌面缩放 Dock", description: "鼠标靠近时按距离曲线平滑放大图标的悬浮应用栏。" },

  // Blocks
  "ai-workspace": { title: "对话工作台", description: "切换会话，点一句快捷提示，或自己写一条消息。回复仅作本地演示。" },
  "project-tracker": { title: "项目看板", description: "给周末放映会添一件待办，按名称、负责人或进度筛选，点状态图标就能更新进度。" },
  "analytics-dashboard": { title: "数据面板", description: "切换 7 天、30 天和 90 天，查看图表、明细和变化。可导出当前时段的示例数据。" },
  "settings-center": { title: "桌面设置", description: "在桌面偏好设置里切换分类，试用开关、菜单和滑块。" },
  "product-landing": { title: "产品主页", description: "从首屏文字动效到功能介绍，试试切换计费周期和展开常见问题。" },
  "photo-journal": { title: "字体手记", description: "一份排版小刊。拖动封面、点击字样或翻开目录，阅读字形笔记。" },
  "lamp-store": { title: "台灯小店", description: "带开关灯、选色和购物袋的单品页。可增减不同款式的数量，复制购物清单，或接入自己的结算流程。" },
  portfolio: { title: "个人作品集", description: "按类别筛选作品，再选一张查看项目细节。" },
};

export const controlLabelZh: Record<string, string> = {
  limit:"文件数量", maxMB:"单个文件上限", currency:"货币符号",
  pitch:"网点密度", paper:"纸色", ground:"底色",
  people: "用餐人数", total: "账单金额", start: "起始比例",
  lineCount: "线条数量", panelGap: "折页间距", accent: "强调色", grain: "颗粒强度",
  ribs: "玻璃条数", ink: "油墨颜色", sample: "试排文字",
  initialIndex: "起始索引（从 0 开始）",
  minutes: "起始分钟数",
  showCounter: "显示页数",
  showPreview: "显示文件夹",
  title: "标题",
  initialPosition: "初始分割位置",
  price: "价格文字",
  mondayFirst: "以周一为首日",
  date: "日期文字",
  time: "活动时间",
  venue: "地点",
  showHex: "显示十六进制色值",
  showPath: "显示路径",
  angle: "纸张倾斜角度",
  location: "所在地",
  length: "验证码位数",
  error: "错误文案",
  numbered: "显示章节序号",
  barColor: "柱形颜色",
  allowCreate: "允许新增任务",
  name: "名称",
  variant: "视觉变体",
  size: "尺寸",
  label: "文案",
  loading: "加载中",
  disabled: "禁用",
  invalid: "错误态",
  bordered: "虚线边框",
  step: "步进",
  interactive: "可交互悬停",
  dot: "状态圆点",
  status: "在线状态",
  value: "数值",
  tone: "语义色调",
  indeterminate: "不确定进度",
  shimmer: "流光扫过",
  totalPages: "总页数",
  side: "弹出方向",
  speed: "动画速度",
  intensity: "强度",
  blur: "模糊度",
  opacity: "不透明度",
  animate: "开启动画",
  position: "光晕位置",
  spread: "扩散范围",
  gap: "点距",
  fade: "边缘渐隐",
  columns: "分栏数",
  accentLine: "强调参考线",
  frequency: "颗粒频率",
  spacing: "线间距",
  vignette: "暗角",
  pattern: "图案样式",
  scale: "缩放比例",
  strokeWidth: "线宽",
  cellSize: "网格大小",
  radius: "影响半径",
  count: "星星数量",
  density: "密度",
  linkDistance: "连线距离",
  fontSize: "字符大小",
  direction: "入场方向",
  distance: "距离",
  duration: "持续时间",
  stagger: "交错间隔",
  strength: "磁吸力度",
  stiffness: "弹簧刚度",
  damping: "阻尼",
  maxTilt: "最大倾角",
  glare: "镜面高光",
  hoverScale: "悬停缩放",
  tapScale: "按压缩放",
  decimals: "小数位数",
  text: "演示文本",
  reverse: "反向滚动",
  pauseOnHover: "悬停暂停",
  magnification: "最大放大尺寸",
};
