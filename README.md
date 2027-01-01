<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/kiln/kiln-icon-dark.svg">
    <img src="./public/brand/kiln/kiln-icon-light.svg" width="88" height="88" alt="Kiln">
  </picture>
</p>

<h1 align="center">Kiln</h1>

<p align="center"><strong>简体中文</strong> · <a href="./README.en.md">English</a></p>

<p align="center">
  An interactive React component library with a visual theme editor and runnable Vite Starter Kits.
</p>

<p align="center">
  <a href="#quick-start">Quick Start</a> ·
  <a href="#starter-kit">Starter Kit</a> ·
  <a href="#ai-integration">AI 编程助手</a> ·
  <a href="#scripts">脚本</a> ·
  <a href="./LICENSE">MIT</a>
</p>

Kiln 是一个桌面优先的 React 组件库。你可以直接在卡片里试用组件，对比主题，把选中的作品一起导出为可运行的项目。界面提供中文和英文，基于 React 19、TypeScript、Tailwind CSS v4、Radix UI 和 Motion 构建。

## 核心功能

| 功能 | 用法 |
| --- | --- |
| 44 件公开作品 | 27 个界面组件、10 个动效、5 个交互背景、2 套完整页面。直接拖动、点击，或放大预览并查看源码。 |
| 10 套实时主题 | 在首页切换 Paper、Graphite、Aurora Glass、Swiss、Brutal、Terminal、Noir、Moss、Clay 和 Platinum。每套都有深浅两种模式。基础控件跟随主题，独立作品保留自己的配色。 |
| Visual Studio | 在 `/studio` 调整颜色、字体、圆角、描边、阴影与材质，实时查看结果。支持保存预设，导出 `DESIGN.md`、CSS 变量、Tailwind v4 CSS、DTCG 格式的设计变量和 shadcn/ui CSS。 |
| 搜索与筛选 | 在当前分类内搜索，或用 <kbd>Ctrl</kbd> + <kbd>K</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd> 全局搜索并直接试用结果。可按新到、开源接入、用途和收藏筛选。 |
| 个人收藏 | 收藏后可多选打包。隐藏作品后可以立即撤销，或在「已隐藏」中恢复。收藏、浏览记录、隐藏状态和自定义主题保存在当前浏览器中。 |
| Starter Kit | 选择单件或多件，一键下载 Vite 项目。包含依赖清单、源码、示例、选中的主题、所需素材及许可说明。 |

## Quick Start

开发环境使用 Node.js 24 和 pnpm 10。克隆仓库后，在项目根目录执行以下命令。

```bash
pnpm install --frozen-lockfile
pnpm dev
```

打开 Vite 输出的地址。Windows 用户安装依赖后，也可以双击 [Kiln.cmd](./Kiln.cmd) 在固定端口 5276 启动。浏览器按站点地址分别保存数据，想继续使用原有收藏时请保持浏览器、主机名和端口一致。

## Starter Kit

1. 在首页点选主题，直接试用卡片。需要单个组件时，点标题进入详情，调好参数后选择「下载源码包」。
2. 需要多个组件时，点爱心收藏，进入「收藏」→「挑选打包」，勾选作品后点「打包」。浏览器会生成一个 ZIP。
3. 解压后进入包含 `package.json` 的目录，运行 `pnpm install` 和 `pnpm dev`。运行 `pnpm build` 可做类型检查和生产构建。

接入已有 React 项目时，从 `selection.json` 找到文件清单和依赖，参考 `src/examples/` 中的调用方式。合并所需依赖，保留 `@` 到 `src` 的路径别名或改写导入路径，并引入 `src/index.css`。示例采用本地数据，上传、验证、支付等业务逻辑由接入方实现。

## AI Integration

**使用导出的项目。** 把解压后的 Starter Kit 交给编程助手。先读 `DESIGN.md` 了解当前主题和交互规范，再按 `selection.json` 定位组件、示例和依赖。也可以在站内选择「复制给 AI」获取接入说明。

**直接使用仓库。** 运行 `pnpm registry` 可刷新以下文件。开发服务器和构建后的网站均从根路径提供 `public/` 中的内容。

| 仓库文件 | 站点路径 | 用途 |
| --- | --- | --- |
| [llms.txt](./public/llms.txt) | `/llms.txt` | 阅读主题清单和组件接入约定。 |
| [ai-index.json](./public/r/ai-index.json) | `/r/ai-index.json` | 按名称、类型或标签定位作品，读取主题的 `designMd`、`css` 和 `tokens` 路径。 |
| [Paper 的 DESIGN.md](./public/r/themes/paper.DESIGN.md) | `/r/themes/<id>.DESIGN.md` | 将所选主题的规范保存为目标仓库中的 `DESIGN.md`，搭配同名 CSS 使用。 |
| [registry.json](./public/r/registry.json) | `/r/registry.json` | 查询注册表。除 44 件作品外，还包含 4 个共享依赖条目。 |
| [价格筛选示例](./public/r/price-range.json) | `/r/<name>.json` | 读取源码和 `meta.usage`，按 `files[].target` 放置文件，合并 `dependencies`，递归解析 `registryDependencies`。 |

例如，可以把下面这段任务交给能读取本仓库的编程助手。

> 先读 public/llms.txt 和 public/r/themes/paper.DESIGN.md。从 public/r/ai-index.json 找到 price-range，按它的注册表记录接入价格筛选组件。保留键盘操作，使用现有商品数据，并检查依赖是否齐全。

## Scripts

以下两列对应同一组 `package.json` 脚本。仓库使用 `pnpm-lock.yaml` 锁定依赖，主项目的构建脚本会调用 pnpm。

| pnpm | npm | 作用 |
| --- | --- | --- |
| `pnpm dev` | `npm run dev` | 启动 Vite 开发服务器。 |
| `pnpm registry` | `npm run registry` | 生成注册表、主题文件和 AI 索引。 |
| `pnpm typecheck` | `npm run typecheck` | 运行 TypeScript 项目检查。 |
| `pnpm build` | `npm run build` | 依次生成注册表、运行 `tsc -b` 和 `vite build`，产出 `dist/`。 |
| `pnpm preview` | `npm run preview` | 在本地预览生产构建。 |
| `pnpm test` | `npm test` | 核对已生成的注册表、主题、示例、筛选和搜索。 |
| `pnpm test:kit` | `npm run test:kit` | 检查单件导出，并对合集、独立作品集和两套整页项目做类型检查和 Vite 构建。 |
| `pnpm export:starter` | `npm run export:starter` | 验证并输出完整合集、独立作品集和两套整页的 ZIP。 |
| `pnpm export:arrivals` | `npm run export:arrivals` | 验证并输出标有「新到」的作品合集。 |

修改代码后，按顺序执行 `pnpm build`、`pnpm test`、`pnpm test:kit`。两个导出脚本把 ZIP 写入本地 `exports/`，该目录不纳入版本控制。

## 目录结构

```text
public/
  brand/kiln/          Kiln 的图标、字标和 favicon
  brand-preview.html   品牌资产预览
  fonts/               本地字体子集与许可
  r/                   生成的组件注册表和主题文件
  llms.txt             编程助手入口
src/
  registry/
    manifest/          作品清单、示例、依赖解析与 Starter Kit 生成逻辑
    strata/            可移植组件、动效、背景、页面、基础样式与主题引擎
  demos/               卡片与交互示例
  site/                站点导航、画廊、工作台、搜索、收藏和国际化
scripts/               注册表生成、测试和导出
```

新增作品前可阅读 [贡献指南](./CONTRIBUTING.md)。品牌素材可在 [图标目录](./public/brand/kiln/) 中查看。

## License

Kiln 采用 [MIT License](./LICENSE)。第三方依赖、字体许可及设计参考见 [Third-Party Notices](./THIRD_PARTY_NOTICES.md) 和 [字体许可](./public/fonts/OFL.txt)。
