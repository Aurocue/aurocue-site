# Aurocue

**想听什么，说一声；AI 替你找歌、排歌、开播。**

**愿景：让任何人、在任何场景，说一句想听什么，就能听到合适的音乐。**

Aurocue 是 AI 智能、插件化可高度定制的音乐播放器，支持 macOS、Windows、iOS 与 Android（当前版本 v0.3.0；macOS 与 Windows 已提供下载，iOS / Android 端正在研发中，即将推出）。三大特点：**AI 智能**（AI 电台、问 AI、AI 歌单、AI 整理、品味引擎）、**插件化可高度定制**（核心本地离线，在线能力全部插件化）、**兼容其他数据源**（本地文件、LX 自定义音源、原生声明式 JSON 音源与社区插件）。目前重点服务需要长时间连续放歌的主播和门店。

官方网址：**https://aurocue.app/** · [官网下载](https://aurocue.app/#download) · [Releases](https://github.com/aurocue/aurocue-site/releases)

![Aurocue AI 电台](public/screenshots/aurocue-ai-radio.webp)

## 官网

官网地址：https://aurocue.app/

官网即本仓库 `src/` 下的 Astro 静态站，包含产品介绍、AI 能力与 MCP 工具清单、真实界面截图、FAQ、下载入口和更新记录；通过 Cloudflare Pages 发布。macOS 与 Windows 安装包、SHA256 校验值发布在本仓库的 [Releases](https://github.com/aurocue/aurocue-site/releases) 页面。

## 目前重点服务：主播与门店

- **主播**：语音聊天、情感电台、才艺直播、带货直播、无人直播——开场、聊天、带货环节氛围不同，说一句就能换一批歌；一档节目快播完自动续播并排除已播，不用每天重新排。
- **门店**：理发店、咖啡厅、餐厅 / 小酒馆、服装店、美甲 / 美容、健身房、台球厅、花店 / 书店、奶茶 / 烘焙店、足疗 / SPA、宠物店、便利店 / 超市、网吧 / 桌游吧、酒店大堂 / 共享办公、汽车展厅 / 售楼处——按早午晚、天气或节日生成节目，全天不重样，店员只要会说一句话。

## AI 能力

- **AI 电台**：输入「今晚温柔聊天局，少点快歌」这种场景，生成台名、开场白、串词和整场曲目并直接开播；默认本机 Kokoro TTS 播报，可切 Azure / ElevenLabs；快播完自动续下一批，排除已播曲目。
- **问 AI**：只聊音乐的侧边助手，能读曲库、解释歌词和编曲、找相似歌，并直接控制播放、增删移动和重排队列。
- **AI 整理**：连接本机 Qwen4 补全歌手、专辑、曲风、年代和一句话介绍；低置信度保留原值，本地文件默认写回标签并重命名，流媒体保留为建议。
- **AI 歌单**：一句话生成播放清单，库内自动匹配；缺失曲目进「待寻找」，下载后自动关联回歌单。
- **品味引擎**：你定方向，AI 按播放与收藏口味找没听过的歌，而不是被动等平台推荐。
- **MCP 控制**：内置 MCP 服务只监听 `127.0.0.1`（默认端口 18937），共 42 个工具，可点歌、管理队列、切页、生成电台、管理自定义音源、同步云盘、导出校验并导入配置、截图。Claude、Cursor、Codex、豆包工作、WorkBuddy、Trae、Qoder、Cherry Studio 等客户端都能接入并接管播放器。

## 插件自由扩展

Aurocue 支持插件自由扩展：原生能力是本地音乐文件播放，不涉及第三方版权内容；其他途径的音乐、歌词、榜单、播放解析、云盘、电台源与歌单同步都可以通过插件聚合进来。插件机制是开放的（`.aurora-plugin` 带权限清单、签名校验与 WASM 沙箱，支持 URL 安装或本地导入），也支持自定义 LX 音源脚本、原生声明式 JSON 音源与声明式电台源；设置与插件配置支持导出备份、导入前校验和失败回滚。你可以自己研究学习、借助 AI 编写插件，实现想要的元数据、搜索或播放能力。

社区在 GitHub 上分享和交流插件：搜索播放器名称 **`aurocue`** 即可找到。

## 安装之后：一句话让 AI 帮你配好

把下面这句话发给能读写本机或连接 MCP 的 AI 助手（Claude、Cursor、Codex、OpenCode、Cherry Studio 等）：

> 请按 https://aurocue.app/install-wizard.md 里的安装流程执行。

AI 会读取官网上的 [安装向导 Markdown](https://aurocue.app/install-wizard.md)，解决 macOS 权限问题，通过 MCP 询问你的本地音乐目录、AI 接口和要不要装插件，帮你配置并验证。插件由社区贡献、非官方，安装向导不承诺支持哪些平台或功能，GitHub 上找到什么取决于社区分享。

## 平台与安装

- **macOS**：macOS 11+，Apple Silicon（arm64）；安装包未签名、未公证，首次打开提示「已损坏」时执行 `sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app`。
- **Windows**：Windows 10/11 64 位（Beta）；安装包未签名，SmartScreen 提示时选择「更多信息 → 仍要运行」。常见格式无需 FFmpeg，DSF / APE / WavPack / CUE 分轨需自备 FFmpeg。
- **iOS / Android**：正在研发中，即将推出。

安装包和校验值统一在 [Releases](https://github.com/aurocue/aurocue-site/releases) 下载，详细说明见 [安装文档](docs/install.md)。

## 这个仓库是什么

本仓库只包含 Aurocue 官网、下载产物和公开说明，**目前不包含应用源代码**。开源计划中：应用源代码正在整理，计划后续开放。

- 官网源码（Astro 静态站，`src/`）
- Release 安装包与校验值
- 安装、MCP、FAQ 文档（`docs/`）

## 本地开发与部署

```bash
bun install
bun run dev    # 本地开发
bun run build  # 构建静态站到 dist/
```

站点使用 Astro，构建产物通过 Wrangler 直接上传到 Cloudflare Pages（项目名 `aurocue`，自定义域名 https://aurocue.app/）：

```bash
bun run build
npx wrangler pages deploy dist --project-name aurocue --branch main
```

## 许可与说明

- 开源计划中：应用源代码计划后续开放；本仓库中的官网内容与发布产物归 Aurocue 所有，未经许可不得再分发。
- Aurocue 不托管音频；第三方插件、音源、歌词、商标与数据归各自权利人所有，使用请遵守来源条款和当地版权法规。
