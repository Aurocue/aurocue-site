export const site = {
  name: "Aurocue",
  url: "https://aurocue.github.io/aurocue-site/",
  repo: "https://github.com/aurocue/aurocue-site",
  org: "https://github.com/aurocue",
  title: "Aurocue — 本地优先的 AI 音乐库｜AI 电台、AI 整理、问 AI",
  description:
    "Aurocue 是本地优先的 AI 音乐库：AI 电台、问 AI、AI 整理标签、AI 歌单，支持 24bit、百度网盘与本地无损文件。音频不上传，模型可跑在本机。macOS 下载现已提供；Windows Beta 构建准备中。",
  tagline: "把音乐库交给 AI，音乐留在本机",
  version: "0.1.0",
};

export const hero = {
  eyebrow: "AUROCUE · 本地优先的 AI 音乐库",
  headline: "把音乐库交给 AI，音乐留在本机",
  subhead:
    "桌面音乐库 + AI 助手。整理标签、发现新歌、生成电台和歌单；支持 24bit、百度网盘与本地文件。音频不上传，AI 可以只跑在这台电脑上。",
  note: "v0.1.0 · macOS 11+ / Apple Silicon · Windows 10/11 Beta（准备中）· macOS 安装包未签名，首次安装需手动放行",
};

export const nav = [
  { label: "AI 能力", href: "#ai" },
  { label: "界面", href: "#shots" },
  { label: "本地优先", href: "#privacy" },
  { label: "下载", href: "#download" },
  { label: "FAQ", href: "#faq" },
];

export const features = [
  {
    title: "AI 电台",
    blurb: "说一个场景，AI 排歌、写台名和串词，本地 TTS 开播。",
    detail: "默认 Kokoro，可切 Azure / ElevenLabs；播完自动续批并排除已播。",
  },
  {
    title: "问 AI",
    blurb: "只聊音乐的侧边助手，能读曲库，也能控制播放。",
    detail: "面板并排停靠；支持拖歌；可播放、暂停、切歌、下载、跳页。",
  },
  {
    title: "AI 整理",
    blurb: "本机 Qwen4 补全歌手、专辑、曲风、年代和介绍。",
    detail: "低置信度保留原值；确认后写回标签和文件名，不自动覆盖。",
  },
  {
    title: "AI 歌单",
    blurb: "一句话生成播放清单，库内自动匹配。",
    detail: "缺失曲目进「待寻找」；下载后自动关联回歌单。",
  },
  {
    title: "品味引擎",
    blurb: "从播放、收藏、下载学习口味，在熟悉里掺新歌。",
    detail: "本地画像，不依赖云端账号；LLM 可选。",
  },
  {
    title: "MCP 控制",
    blurb: "本机 AI 客户端可以点歌、切页、生成电台、截图。",
    detail: "只监听 127.0.0.1；token 可选；WebView 快照不需要录屏权限。",
  },
];

export const deepDives = [
  {
    id: "radio",
    kicker: "AI RADIO",
    title: "一句话，生成一档节目",
    body:
      "告诉它「周五晚上，雨，写代码」，它会给出台名、开场白、曲目和每首歌的串词。默认用本机 Kokoro TTS 播报，也可以切 Azure / ElevenLabs；一档播完自动续下一批，不重复已经播过的歌。",
    points: ["台名、开场白、串词一起生成", "本地 TTS，声音不离开电脑", "自动续批，不重复已播"],
    image: "aurocue-ai-radio.webp",
    alt: "Aurocue AI 电台页面，显示「深夜私语」节目、AI 导播串词和接下来的节目单",
    caption: "AI 电台：台名、导播、串词和节目单",
  },
  {
    id: "ask",
    kicker: "ASK AI",
    title: "只聊音乐，但能控制播放器",
    body:
      "面板停在右侧，不挡列表。把歌拖进去，问歌词、编曲、背景或相似推荐；也可以直接说「播放最常听的 10 首」「下载班得瑞」「播放爵士电台」。它只回答音乐相关话题，越界会拒绝。",
    points: ["拖歌进面板，切歌不丢上下文", "能读曲库、控制播放和下载", "音乐之外的问题会拒绝"],
    image: "aurocue-ask-ai.webp",
    alt: "Aurocue 问 AI 面板与音乐库并排，显示用户提问「用一句话介绍《枫》」和歌词解读回答",
    caption: "问 AI：面板并排，直接问歌词和背景",
  },
  {
    id: "curate",
    kicker: "AI CURATION",
    title: "把缺标签的歌曲补完整",
    body:
      "网盘和本地文件常常缺标签。Aurocue 把歌名、歌手、专辑、文件名和已有歌词发给本机 Qwen4，补全曲风、语言、年代和介绍；低置信度保留原值，确认后才写回。",
    points: ["本机 Qwen4，不上传音频", "低置信度不强行覆盖", "确认后写回标签和文件名"],
    image: "aurocue-ai-organize.webp",
    alt: "Aurocue AI 整理页面，显示 Qwen4 模型状态、曲目统计和待整理列表",
    caption: "AI 整理：批量补全曲风、年代和介绍",
  },
];

export const privacy = {
  title: "本地优先，不是口号",
  body:
    "音频文件不上传。默认连接本机 Unsloth Studio 的 Qwen4，只把歌名、歌手、专辑、文件名和已有歌词片段发给模型。百度网盘用内置浏览器授权，不读取、不保存 Cookie；MCP 只监听 127.0.0.1。",
  points: [
    "音频不上传，模型可以只跑本机",
    "百度网盘登录态留在内置浏览器",
    "MCP 只监听本机，不暴露局域网",
    "曲库、下载和日志都在本机",
  ],
};

export const sources = [
  ["本地文件", "自动扫描、标签识别、离线播放、歌词", "支持 FLAC、MP3、M4A、AAC、WAV、AIFF；DSD/APE 等按转码能力"],
  ["百度网盘", "内置浏览器授权、目录导入、同步、下载、在线播放", "依赖百度网页版；改版可能失效；不读取/保存 Cookie"],
  ["24bit", "搜索、榜单、详情、下载、播放", "第三方站点，非官方合作；有每日额度；接口可能变"],
  ["Radio Browser", "全球直播电台、按曲风/国家筛选、收藏", "只代理播放，不录制、不下载、不回放"],
  ["Apple Music / 网易云 / ListenBrainz", "展示排名，本地有歌才可播", "只展示排名；版权归来源"],
  ["网易云", "扫码登录，同步「我喜欢的音乐」元数据", "只同步歌名/歌手/封面；不下载网易云音频"],
  ["LRCLIB", "自动补全 LRC 歌词", "第三方歌词库；没有歌词时可手动重试"],
];

export const comparison = [
  ["曲库", "本地文件", "平台版权库", "本地 + 百度网盘 + 第三方音源"],
  ["标签整理", "手动", "平台已完成", "AI 补全，确认后写回"],
  ["发现", "随机/手动", "平台算法", "本地品味引擎 + AI"],
  ["电台", "固定栏目", "平台电台", "一句话生成节目 + TTS 主持"],
  ["AI 操作播放器", "通常没有", "有限", "问 AI + 本机 MCP"],
  ["音频去向", "本机", "平台", "本机；AI 默认本机"],
];

export const downloads = {
  version: "0.1.0",
  macosLabel: "下载 macOS 版",
  windowsLabel: "关注 Windows Beta",
  macosUrl:
    "https://github.com/aurocue/aurocue-site/releases/download/v0.1.0/Aurocue-0.1.0-macos-arm64.dmg",
  windowsUrl: "https://github.com/aurocue/aurocue-site/releases",
  allUrl: "https://github.com/aurocue/aurocue-site/releases",
  checksumUrl:
    "https://github.com/aurocue/aurocue-site/releases/download/v0.1.0/SHA256SUMS.txt",
  macosFile: "Aurocue-0.1.0-macos-arm64.dmg",
  windowsFile: "Windows build · coming soon",
  macosRequirements: "macOS 11+，Apple Silicon（arm64）；未签名、未公证",
  windowsRequirements: "Windows 10/11 64 位；Beta；0.1.0 暂未提供安装包",
  macosSteps: [
    "打开 DMG，把 Aurocue.app 拖进「应用程序」。",
    "如果提示“已损坏，无法打开”，执行：sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app",
    "重新打开 Aurocue。命令只需首次执行一次。",
  ],
  windowsSteps: [
    "运行 NSIS 安装包。",
    "SmartScreen 提示时选择「更多信息 → 仍要运行」。",
    "百度网盘等依赖网页登录的功能尚未在 Windows 实机完整验证。",
  ],
};

export const updates = [
  {
    version: "0.1.0",
    date: "2026-12-13",
    title: "首个公开版本",
    summary: "Aurocue 官网与首个公开版本。AI 电台、问 AI、AI 整理、AI 歌单、品味引擎和 MCP 控制一起发布。",
    image: "aurocue-ai-radio.webp",
    href: "#download",
  },
];

export const faqs = [
  {
    q: "Aurocue 是什么？",
    a: "本地优先的桌面 AI 音乐库。它管理本地文件、百度网盘和第三方音源，提供播放、歌词、榜单、AI 整理、AI 电台、问 AI 和 AI 歌单。不是在线流媒体，不托管音频。",
  },
  {
    q: "Aurocue 和 Aurora 极光音乐是什么关系？",
    a: "Aurocue 是正式新名称，前身是 Aurora 极光音乐。名字来自 Aurora + Cue，保留原来的极光意象，加上音乐里的 cue（起播点/提示）。功能和数据延续；具体迁移说明以版本更新公告为准。",
  },
  {
    q: "Aurocue 开源吗？",
    a: "不开源。应用源代码私有；GitHub 上的 aurocue-site 只包含官网、下载产物和说明文档。",
  },
  {
    q: "支持哪些系统？",
    a: "macOS 11+（Apple Silicon）；Windows 10/11 64 位目前为 Beta，0.1.0 暂未提供安装包，后续在 Releases 发布。部分依赖网页登录的功能还需要实机验证。",
  },
  {
    q: "为什么 macOS 提示“已损坏，无法打开”？",
    a: "当前安装包未签名、未公证，系统给下载文件加了隔离标记。按下载区的 xattr 命令处理即可，不是文件损坏。",
  },
  {
    q: "会上传我的音乐吗？",
    a: "不上传音频。AI 默认连接本机模型，只发送歌名、歌手、专辑、文件名和已有歌词片段；如果把模型地址改成云端服务，这些文本会发给该服务。百度网盘登录用内置浏览器，不读取、不保存 Cookie。",
  },
  {
    q: "AI 需要什么模型？",
    a: "AI 整理、问 AI、AI 歌单需要 OpenAI 兼容的模型服务；默认示例是本机 Unsloth Studio 的 Qwen4。AI 电台在 LLM 不可用时会回退本地导播。具体配置见文档。",
  },
  {
    q: "支持哪些音源？",
    a: "本地文件、百度网盘、24bit、Radio Browser 直播电台，以及 Apple Music / 网易云 / ListenBrainz 榜单。第三方源不是官方合作，请遵守各自条款。",
  },
  {
    q: "能下载音乐吗？",
    a: "可以对支持的第三方源执行下载，受源站额度和规则限制。Aurocue 不提供盗版内容，使用者需对下载和使用的内容拥有相应权利。",
  },
  {
    q: "MCP 是什么？怎么用？",
    a: "在设置里开启 MCP 后，本机 AI 客户端可以通过 127.0.0.1 读取播放状态、点歌、控制播放、切页和截图。默认只监听本机；可设置 token。",
  },
  {
    q: "数据存在哪里？",
    a: "数据库、下载目录和日志都在本机。具体路径以当前版本设置页和安装说明为准；卸载应用通常不会删除已经下载到音乐目录的文件，但仍建议先备份。",
  },
  {
    q: "价格和授权？",
    a: "当前版本可直接下载体验；后续价格与授权方式以官网和 Release 说明为准。",
  },
];

export const facts = [
  "Aurocue 是本地优先的桌面 AI 音乐库，支持 macOS 11+（Apple Silicon）与 Windows 10/11（Beta；0.1.0 暂未提供安装包）。",
  "支持本地文件、百度网盘、24bit、Radio Browser 直播电台，以及 Apple Music / 网易云 / ListenBrainz 榜单。",
  "AI 电台能按一句话场景生成台名、开场白、串词和曲目，默认用本机 Kokoro TTS 播报，并自动续批。",
  "问 AI 只回答音乐相关问题，能读取曲库、解释歌词、找相似歌，并直接控制播放。",
  "AI 整理使用本机 Unsloth / Qwen4 补全歌手、专辑、曲风、年代和介绍，确认后才写回标签。",
  "AI 歌单把一句话变成清单，库内自动匹配；缺失曲目进「待寻找」，下载后自动关联。",
  "音频文件不上传；使用本机模型时，文本数据不离开这台电脑。",
  "内置 MCP 服务只监听 127.0.0.1，本机 AI 客户端可点歌、切页、调音量、生成电台和截图。",
  "应用源代码私有；公开仓库只包含官网、下载产物和说明文档。",
  "当前 macOS 安装包未签名、未公证，首次安装需要手动移除隔离标记。",
];
