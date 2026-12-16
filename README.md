# Aurocue

为主播和门店做的 AI 音乐播放器，面向 macOS 与 Windows。当前版本 v0.3.0。

官方网址：**https://aurocue.app/** · [官网下载](https://aurocue.app/#download) · [Releases](https://github.com/aurocue/aurocue-site/releases)

![Aurocue AI 电台](public/screenshots/aurocue-ai-radio.webp)

## 官网

官网地址：https://aurocue.app/

官网就是本仓库 `src/` 下的 Astro 静态站：包含产品介绍、AI 能力与 MCP 工具清单、真实界面截图、FAQ、下载入口和更新记录。官网通过 Cloudflare Pages 发布；macOS 与 Windows 安装包、SHA256 校验值发布在本仓库的 [Releases](https://github.com/aurocue/aurocue-site/releases) 页面。

## 这个仓库是什么

本仓库只包含 Aurocue 官网、下载产物和公开说明，**不包含应用源代码**。应用源代码私有。

- 官网源码（Astro 静态站）
- Release 安装包与校验值
- 安装、MCP、FAQ 文档

## AI 能力

- **AI 电台**：一句话生成台名、开场白、串词和曲目，本地 TTS 播报，自动续批。
- **问 AI**：只聊音乐的侧边助手，能读曲库、解释歌词、找相似歌，并直接控制播放。
- **AI 整理**：本机 Qwen4 补全歌手、专辑、曲风、年代和介绍，确认后写回标签。
- **AI 歌单**：一句话生成清单，库内匹配；缺失曲目进「待寻找」，下载后自动关联。
- **品味引擎**：你定方向，AI 按播放与收藏口味找没听过的歌。
- **MCP 控制**：本机 AI 客户端可点歌、管理队列、切页、生成电台、管理自定义音源和截图，共 38 个工具。
- **插件与自定义音源**：插件中心支持校验签名与哈希的 `.aurora-plugin` 与 WASM 沙箱；自定义 LX 音源脚本、声明式电台源按需导入启用；设置页支持局域网多端配对。

## 平台

- macOS 11+（Apple Silicon）；安装包未签名、未公证。
- Windows 10/11 64 位（Beta）；安装包未签名，不内置 FFmpeg，DSF/APE/WavPack/CUE 需自备 FFmpeg。
- 默认安装包是离线可用的本地音乐库，不内置百度网盘、网易云等第三方音乐服务插件或音源脚本；需要时请自行导入并启用。

## 本地开发

```bash
bun install
bun run dev
bun run build
```

站点使用 Astro，构建产物在 `dist/`，通过 Wrangler 直接上传到 Cloudflare Pages（项目名 `aurocue`，自定义域名 https://aurocue.app/）：

```bash
bun run build
npx wrangler pages deploy dist --project-name aurocue --branch main
```

## 许可

应用源代码私有；本仓库中的官网内容与发布产物归 Aurocue 所有，未经许可不得再分发。第三方商标与数据归各自权利人所有。
