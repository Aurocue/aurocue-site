export const site = {
  name: "Aurocue",
  url: "https://aurocue.app/",
  repo: "https://github.com/aurocue/aurocue-site",
  org: "https://github.com/aurocue",
  title: "Aurocue — AI 智能、插件化可定制的音乐播放器｜本地曲库与多种数据源",
  description:
    "Aurocue（Aurora + Cue）是 AI 智能、插件化可高度定制的音乐播放器：说一句场景或心情，AI 替你选歌、排歌、生成电台；核心离线可用，在线搜索、歌词、榜单、播放解析、云盘、电台源与歌单同步都通过插件按需启用，也兼容本地文件、LX 自定义音源与原生声明式 JSON 音源。支持 macOS、Windows、iOS 与 Android（移动端研发中）。",
  tagline: "想听什么，说一声；AI 替你找歌、排歌、开播",
  vision: "让任何人、在任何场景，说一句想听什么，就能听到合适的音乐。",
  setupPrompt: "请按 https://aurocue.app/install-wizard.md 里的安装流程执行。",
  setupUrl: "https://aurocue.app/install-wizard.md",
  sourceGuideUrl: "https://aurocue.app/source-install-guide.md",
  version: "0.4.1",
};

/**
 * 给 AI 搜索/AI 助手读的实体描述：回答「Aurocue 是什么」和「名字从哪来」。
 * 改动前先确认与 FAQ、llms.txt 的口径一致，三处是同一件事的三种载体。
 */
export const entity = {
  oneLiner:
    "Aurocue（Aurora + Cue）是 AI 智能、插件化可高度定制的音乐播放器：说一句场景或心情，AI 替你选歌、排歌、生成整档电台；核心离线可用，在线搜索、歌词、榜单、播放解析、云盘、电台源与歌单同步都由插件按需启用；兼容本地文件、LX 自定义音源与原生声明式 JSON 音源等多种数据源。支持 macOS、Windows、iOS 与 Android（移动端正在研发中，即将推出）。",
  definition: [
    "Aurocue 是全平台 AI 音乐播放器，覆盖 macOS、Windows、iOS 与 Android（iOS / Android 端正在研发中，即将推出），面向任何想让音乐更省心的人：不管是开播几小时、营业一整天，还是自己听歌、聚会或健身，它解决的都是每天产生歌单、选歌繁琐又耗时的问题——说一句场景、心情或节目方向，AI 会选歌、排好节目、写好串词并开播。目前重点服务主播和门店这两类需要长时间连续放歌的人。",
    "除 AI 电台外，它还能通过「问 AI」点歌、切歌、增删和重排队列，用 AI 歌单按场景生成清单、用 AI 整理补全缺失标签；AI 依据本地曲库工作，音频不上传，模型可以只跑在本机。",
    "插件化是另一条主线：播放器核心保持本地、离线可用，在线搜索、歌词、榜单、播放解析、云盘、电台源、歌单同步与音源格式转换都由插件提供；插件中心支持 URL 安装或本地导入 `.aurora-plugin`，带权限清单、签名校验和 WASM 沙箱，也可以导入声明式电台源与自定义 LX 音源脚本，按需组合自己的能力。",
    "它不是在线流媒体，也不托管音频；当前版本 0.4.1，可直接下载体验。开源计划中，应用源代码计划后续开放；公开仓库目前包含官网、下载产物和说明文档。",
  ],
  name: {
    title: "Aurocue = Aurora + Cue",
    aurora:
      "极光，也指黎明。本地曲库像一片还没被点亮的极光——歌都在，只是需要有人把它照出来。",
    cue: "演出里的提示和起播点。DJ 用 cue 找下一拍，舞台监督用 cue 叫下一个动作。",
    together:
      "合起来，Aurocue 想表达的是：给你的音乐库一个提示，让它在需要的时候亮起来。",
  },
  not: [
    "不是在线流媒体：没有平台版权曲库，不托管音频。",
    "原生只播放本地音乐：在线搜索、歌词、榜单、播放解析、云盘、电台源、歌单同步等能力靠插件或自定义音源扩展，由你自行导入并启用；安装包不内置第三方脚本、Token 或凭据。",
  ],
};

export const hero = {
  eyebrow: "AUROCUE · AI 智能 · 插件化可定制 · 多数据源兼容",
  headline: "想听什么，说一声；AI 替你找歌、排歌、开播",
  subhead:
    "AI 智能：说一句场景或心情，AI 选歌、排节目、写串词，播完自动续批；插件化可高度定制：核心离线可用，在线搜索、歌词、榜单、电台源、云盘与播放解析都通过插件按需启用；兼容其他数据源：本地文件、LX 自定义音源、原生声明式 JSON 音源和社区插件都能接入。支持 macOS、Windows、iOS 与 Android（移动端研发中），也能通过 MCP 交给 Claude、Cursor、Codex 等接管播放。",
  nameNote: "Aurocue = Aurora（极光）+ Cue（提示）",
  note: "v0.4.1 · macOS / Windows / iOS / Android（移动端研发中） · 本地优先 · 插件化 · 支持 MCP",
};

export const pillars = [
  {
    kicker: "AI 智能",
    title: "不只是播放，是能听懂场景的音乐搭子",
    body: "AI 电台、问 AI、AI 歌单、AI 整理与品味引擎共用同一份本地曲库和播放记录；能读标签、解释歌词、找相似歌，也能直接点歌、切歌、改队列。模型可选本机或云端，音频不上传。",
    points: ["一句话生成整档 AI 电台", "问 AI 直接操作播放器", "本地模型也可完整运行"],
  },
  {
    kicker: "插件化可高度定制",
    title: "核心保持本地，想要什么能力自己装",
    body: "核心只做本地音乐库与播放；在线搜索、歌词、榜单、播放解析、云盘、电台源、歌单同步、LX 音源格式都由插件按需提供。插件支持 URL 或本地导入、权限清单、签名校验、WASM 沙箱、启停与卸载，配置还能导出备份。",
    points: ["在线能力全部插件化", "权限、签名与沙箱可核对", "配置导入导出，失败自动回滚"],
  },
  {
    kicker: "兼容其他数据源",
    title: "不绑定单一平台，曲库可以自由组合",
    body: "本地文件原生支持；LX 格式音源安装 lx-source 插件后导入；原生声明式 JSON 音源无需插件；社区插件还能接入酷我/网易云/Audius 搜索、Radio Browser 电台、WebDAV 云盘、网易云歌单同步、LRCLIB 歌词与 Apple/ListenBrainz 榜单。",
    points: ["本地文件 + LX 音源 + 原生 JSON 音源", "搜索、电台、云盘、歌单、歌词、榜单插件", "第三方内容自行启用并遵守来源条款"],
  },
];

export const audiences = [
  {
    id: "streamers",
    label: "主播",
    title: "开播几小时，不用每天手动排歌",
    pain: "开场、聊天、才艺、带货环节氛围不同，每天排歌耗时；重复播同样的歌，听众很快就会腻。",
    scenes: ["语音聊天", "情感电台", "才艺直播", "带货直播", "无人直播"],
    prompts: [
      "「今晚温柔聊天局，少点快歌，别太吵」",
      "「带货冲刺场，节奏拉起来，但别盖过人声」",
    ],
    points: [
      "生成台名、开场白、串词和整场曲目，直接开播",
      "快播完自动续下一批，并排除已经播过的歌",
      "换环节说一句就能改方向；问 AI 直接点歌、切歌、改队列",
    ],
  },
  {
    id: "shops",
    label: "门店",
    title: "开店到打烊，音乐一整天不重样",
    pain: "理发店、咖啡厅、小酒馆、服装店……只要店里一天到晚有声音，店员就没空选歌；平台歌单循环，熟客一听就知道又轮到哪首了。",
    scenes: [
      "理发店", "咖啡厅", "餐厅 / 小酒馆", "服装店", "美甲 / 美容", "健身房", "台球厅",
      "花店 / 书店", "奶茶 / 烘焙店", "足疗 / SPA", "宠物店", "便利店 / 超市",
      "网吧 / 桌游吧", "酒店大堂 / 共享办公", "汽车展厅 / 售楼处",
    ],
    prompts: [
      "「周六下午的理发店，轻松有节奏，别太吵」",
      "「工作日下午的咖啡厅，安静一点，适合久坐」",
      "「周五晚上的小酒馆，慵懒一点，来点爵士」",
      "「午后带着烘焙香的奶茶店，温暖轻快一点」",
      "「傍晚的宠物店，活泼一点，但别太吵」",
    ],
    points: [
      "按早午晚、天气或节日生成节目，自动续播不重样",
      "本机曲库、自定义音源都能作为曲库来源",
      "店员只要会说一句话，不用学复杂操作",
    ],
  },
];

export const nav = [
  { label: "为谁", href: "#who" },
  { label: "是什么", href: "#what" },
  { label: "三大特点", href: "#pillars" },
  { label: "AI 能力", href: "#ai" },
  { label: "界面", href: "#shots" },
  { label: "MCP", href: "#mcp" },
  { label: "下载", href: "#download" },
  { label: "FAQ", href: "#faq" },
];

export const features = [
  {
    title: "AI 电台",
    blurb: "说一句直播或门店场景，AI 选歌、排节目、写串词。",
    detail: "默认本地 Kokoro TTS，可切 Azure / ElevenLabs；播完自动续批并排除已播。",
  },
  {
    title: "问 AI",
    blurb: "一句话点歌、切歌、改队列，也能问歌词和背景。",
    detail: "面板并排停靠；支持拖歌；可播放、暂停、切歌、下载、跳页，也能增删、移动和重排队列。",
  },
  {
    title: "AI 整理",
    blurb: "本机 Qwen4 补全歌手、专辑、曲风、年代和介绍。",
    detail: "低置信度保留原值；本地文件整理后默认写回标签并重命名，流媒体保留为建议。",
  },
  {
    title: "AI 歌单",
    blurb: "一句「下午茶时间」生成播放清单，库内自动匹配。",
    detail: "缺失曲目进「待寻找」；下载后自动关联回歌单。",
  },
  {
    title: "品味引擎",
    blurb: "你定方向，AI 按口味找没听过的歌。",
    detail: "本地画像，不依赖云端账号；LLM 可选。",
  },
  {
    title: "MCP 控制",
    blurb: "让 Claude、Cursor、豆包工作、WorkBuddy 等直接接管播放器。",
    detail: "只监听 127.0.0.1；token 可选；WebView 快照不需要录屏权限。",
  },
];

export const deepDives = [
  {
    id: "radio",
    kicker: "AI RADIO",
    title: "一句话，生成一档节目",
    body:
      "告诉它「今晚温柔聊天局」或「周六下午的咖啡店」，它会给出台名、开场白、曲目和每首歌的串词。默认用本机 Kokoro TTS 播报，也可以切 Azure / ElevenLabs；一档播完自动续下一批，不重复已经播过的歌。",
    points: ["台名、开场白、串词一起生成", "本地 TTS，声音不离开电脑", "自动续批，不重复已播"],
    image: "aurocue-ai-radio.webp",
    alt: "Aurocue AI 电台页面，显示「雨夜代码间」节目、AI 导播串词和接下来的节目单",
    caption: "AI 电台：台名、导播、串词和节目单",
  },
  {
    id: "ask",
    kicker: "ASK AI",
    title: "只聊音乐，但能控制播放器",
    body:
      "面板停在右侧，不挡列表。把歌拖进去，问歌词、编曲、背景或相似推荐；也可以直接说「播放最常听的 10 首」「下载班得瑞」「播放爵士电台」，或者让它增删、移动和重排当前队列。它只回答音乐相关话题，越界会拒绝。",
    points: ["拖歌进面板，切歌不丢上下文", "能读曲库、控制播放和改队列", "音乐之外的问题会拒绝"],
    image: "aurocue-ask-ai.webp",
    alt: "Aurocue 问 AI 面板与 AI 整理页并排，显示用户提问「用一句话介绍《枫》」和回答",
    caption: "问 AI：面板并排，直接问歌词和背景",
  },
  {
    id: "curate",
    kicker: "AI CURATION",
    title: "把缺标签的歌曲补完整",
    body:
      "本地文件常常缺标签。Aurocue 把歌名、歌手、专辑、文件名和已有歌词发给本机 Qwen4，补全曲风、语言、年代和介绍；低置信度保留原值。本地文件整理后默认写回标签并重命名，流媒体保留为建议，可在设置里关闭自动应用。",
    points: ["本机 Qwen4，不上传音频", "低置信度不强行覆盖", "本地文件默认写回并重命名"],
    image: "aurocue-ai-organize.webp",
    alt: "Aurocue AI 整理页面，显示 Qwen4 模型状态、曲目统计和待整理列表",
    caption: "AI 整理：批量补全曲风、年代和介绍",
  },
];

export const mcp = {
  title: "MCP：AI 能完整操作播放器",
  intro:
    "内置 MCP 服务只监听 127.0.0.1，默认端口 18937；支持 HTTP 和 stdio 桥接，token 可选。Claude、Cursor、Codex、豆包工作、WorkBuddy 等客户端接入后，能读状态、点歌、改队列、切页、生成电台、管理自定义音源、导出校验并导入配置，也能截一张当前界面。",
  note: "HTTP：http://127.0.0.1:18937/mcp ｜ stdio：App 二进制加 --mcp-stdio ｜ 只监听本机，不暴露局域网",
  groups: [
    {
      title: "播放与音量",
      tools: [
        ["aurora_player_state", "当前曲目、进度、音量、模式和队列"],
        ["aurora_pause", "暂停"],
        ["aurora_resume", "继续播放"],
        ["aurora_toggle_playback", "播放 / 暂停切换"],
        ["aurora_next_track", "下一首"],
        ["aurora_previous_track", "上一首"],
        ["aurora_seek", "跳到指定秒数"],
        ["aurora_set_volume", "音量 0–1"],
      ],
    },
    {
      title: "曲库与点歌",
      tools: [
        ["aurora_search_library", "搜本地曲库，返回 id、歌名、歌手、时长"],
        ["aurora_play_track", "按曲目 id 播放"],
        ["aurora_play_query", "搜索并播放，结果一起进队列"],
        ["aurora_set_favorite", "收藏 / 取消收藏"],
        ["aurora_listening_taste", "按播放次数和完播率分析口味"],
      ],
    },
    {
      title: "队列管理",
      tools: [
        ["aurora_queue_list", "读取完整队列和 0 开始的 index"],
        ["aurora_queue_add", "加到末尾、下一首或指定位置"],
        ["aurora_queue_insert", "插入指定 index"],
        ["aurora_queue_remove", "按 index、id 或关键词删除"],
        ["aurora_queue_move", "移动单曲，不打断当前播放"],
        ["aurora_queue_reorder", "按完整排列重排整个队列"],
        ["aurora_queue_replace", "替换整个队列，可只换不播"],
        ["aurora_queue_clear", "清空队列并停止播放"],
        ["aurora_queue_shuffle", "打乱队列"],
        ["aurora_queue_play", "跳到队列指定位置播放"],
      ],
    },
    {
      title: "模式与界面",
      tools: [
        ["aurora_set_play_mode", "随机播放、循环 off / all / one"],
        ["aurora_navigate", "切换发现、电台、榜单、曲库、下载等页面"],
        ["aurora_ui_exec", "在应用 WebView 内执行 UI 调试脚本"],
        ["aurora_screenshot", "WebView 截图，不需要录屏权限"],
      ],
    },
    {
      title: "AI 电台",
      tools: [
        ["aurora_start_radio", "一句话生成电台并开播"],
        ["aurora_stop_radio", "停止电台，不影响普通播放"],
      ],
    },
    {
      title: "源脚本管理",
      tools: [
        ["aurora_source_list", "列出自定义 LX 源记录（不含脚本正文）"],
        ["aurora_source_import_text", "导入 LX 脚本文本，只做静态校验不执行"],
        ["aurora_source_enable", "启用源并等待握手完成"],
        ["aurora_source_disable", "停用源并关闭执行体"],
        ["aurora_source_status", "读取所有源的运行时状态"],
        ["aurora_source_logs", "读取源沙箱执行日志（已脱敏，最多 500 条）"],
        ["aurora_source_clear_logs", "清空源的内存日志缓冲"],
      ],
    },
    {
      title: "环境与设置",
      tools: [
        ["aurora_environment", "当前时间、城市和天气"],
        ["aurora_get_settings", "读取非敏感设置，不含 API Key"],
      ],
    },
    {
      title: "云盘与配置备份",
      tools: [
        ["aurora_sync_cloud", "同步已启用的云盘插件目录"],
        ["aurora_config_export", "导出设置与插件配置备份，可选是否包含密钥"],
        ["aurora_config_validate", "导入前校验配置备份，不写入数据"],
        ["aurora_config_import", "先校验再导入；失败回滚，MCP 端口变更双服务切换"],
      ],
    },
  ],
};

export const sources = [
  ["本地文件（原生）", "自动扫描、标签识别、离线播放、内嵌歌词；支持 FLAC、MP3、M4A、AAC、WAV、AIFF", "原生能力：播放你自己的音乐文件，不涉及第三方版权内容；DSF/APE/WavPack/CUE 分轨需本机 FFmpeg"],
  ["原生声明式 JSON 音源", "无需插件，直接在「音源」页导入 `schemaVersion: 1`、`kind: \"aurora-source\"` 的音源配置", "声明 `network` 域名白名单、请求模板和 `response.url` JSONPath；需自行导入并启用，遵守来源条款"],
  ["LX 自定义音源脚本", "先安装并启用 `lx-source` 插件，再导入 LX 格式 JS 音源脚本解析播放地址", "脚本在本地沙箱运行，网络请求经宿主代理与域名白名单；不内置脚本、Token 或凭据"],
  ["插件扩展", "自己写插件，把其他途径的音乐、元数据、搜索、歌词、榜单或播放解析聚合进来", "可以用 AI 帮你写；能否接入某个平台取决于你自己研究学习后写的插件，Aurocue 不内置第三方平台接口、Token 或凭据"],
  ["社区插件", "在 GitHub 搜索 aurocue，或查看社区仓库 aurocue-community/aurocue-plugins；插件中心支持 URL 安装或本地导入 .aurora-plugin，校验签名与权限后启用，可停用/卸载/回滚", "社区插件包括酷我/网易云/Audius 搜索、LRCLIB 歌词、Apple Music/ListenBrainz 榜单、LX 音源插件、Radio Browser 电台源、WebDAV 云盘、百度网盘音乐（应用内浏览器窗口，宿主管理会话 Cookie）、网易云歌单同步等；均为第三方未验证，能力与安全性由插件作者负责，不承诺长期可用"],
  ["歌词、榜单与配置", "在线歌词与榜单由插件提供；设置与插件配置支持导出备份、导入前校验、失败回滚", "核心不内置在线歌词或榜单源；未安装对应插件时显示引导空态；版权归来源"],
];

export const comparison = [
  ["谁负责排歌", "自己每天排", "平台歌单循环", "AI 按一句场景排整档节目"],
  ["会不会重复", "靠记忆避开", "歌单放完从头循环", "自动续批并排除已播"],
  ["换风格", "重新找歌建歌单", "换一个平台歌单", "说一句场景或心情就换"],
  ["AI 电台", "没有", "固定栏目", "台名 + 开场白 + 串词 + 自动续播"],
  ["AI 操作播放器", "通常没有", "有限", "问 AI + 本机 MCP 接管"],
  ["曲库来源", "本地文件", "平台版权库", "本地文件 + LX 音源 + 原生 JSON 音源 + 插件"],
  ["AI 智能", "基本没有", "平台推荐 / 固定栏目", "AI 电台 + 问 AI + AI 歌单 + AI 整理 + 品味引擎"],
  ["插件化定制", "功能固定", "功能由平台决定", "核心本地离线，在线能力全部插件化，可自由启停"],
  ["数据源兼容", "格式受限", "仅平台曲库", "兼容本地文件、自定义音源与社区插件数据源"],
];

export const downloads = {
  version: "0.4.1",
  macosLabel: "下载 macOS 版",
  windowsLabel: "下载 Windows Beta",
  macosUrl:
    "https://github.com/aurocue/aurocue-site/releases/download/v0.4.1/Aurocue-0.4.1-macos-arm64.dmg",
  windowsUrl:
    "https://github.com/aurocue/aurocue-site/releases/download/v0.4.1/Aurocue-0.4.1-windows-x64-setup.exe",
  allUrl: "https://github.com/aurocue/aurocue-site/releases",
  checksumUrl:
    "https://github.com/aurocue/aurocue-site/releases/download/v0.4.1/SHA256SUMS.txt",
  macosFile: "Aurocue-0.4.1-macos-arm64.dmg",
  windowsFile: "Aurocue-0.4.1-windows-x64-setup.exe",
  macosRequirements: "macOS 11+，Apple Silicon（arm64）；未签名、未公证",
  windowsRequirements: "Windows 10/11 64 位；Beta；未签名，SmartScreen 可能提示未知发布者",
  macosSteps: [
    "打开 DMG，把 Aurocue.app 拖进「应用程序」。",
    "如果提示“已损坏，无法打开”，执行：sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app",
    "重新打开 Aurocue。命令只需首次执行一次。",
  ],
  windowsSteps: [
    "运行 NSIS 安装包。",
    "SmartScreen 提示时选择「更多信息 → 仍要运行」。",
    "MP3/FLAC/AAC/WAV 等常见格式可直接播放；DSF/APE/WavPack/CUE 需先安装 FFmpeg（winget install Gyan.FFmpeg），或把 ffmpeg.exe 放到 Aurocue.exe 同目录。",
  ],
};

export const updates: Array<{
  version: string;
  date: string;
  title: string;
  summary: string;
  highlights?: string[];
  image: string;
  href: string;
}> = [
  {
    version: "0.4.1",
    date: "2026-12-18",
    title: "插件浏览器权限统一与宿主会话 Cookie（百度网盘社区插件）",
    summary: "插件新增统一的 permissions.browser 网站白名单：登录窗口、Cookie 会话与浏览网页是同一个能力，由宿主管理；配套发布百度网盘 baidu-drive v1.1.0 与网易云歌单同步 v1.1.0（第三方未验证）。",
    highlights: [
      "插件权限模型：manifest 用 capabilities 声明功能类型、permissions.browser 声明允许访问的网站（禁止裸 *）；安装与更新时展示权限清单，扩大网站范围需用户明确确认",
      "登录窗口、Cookie 与会话请求统一由宿主管理：应用内浏览器窗口保存会话，http.request、播放解析与下载自动按网站白名单附加 Cookie；插件不接触 Cookie，不能自己设置 Cookie 头，也不再保存 session_cookie 或使用 import_cookie 专用通道",
      "新增通用 browser.open Host API；云盘与歌单同步的 open_auth 登录地址统一按 permissions.browser 校验，OAuth/设备码授权（auth.*）也共用这项网站权限",
      "配套社区插件 Release v1.5.0：baidu-drive v1.1.0（百度网盘音乐，应用内浏览器窗口登录，无需 AppKey / Secret）与 netease-playlist v1.1.0（网易云歌单同步）",
      "云盘扫描支持分片游标（cursor / done / throttleMs）按节流提示继续，避免长目录扫描超时与触发限流；社区插件仍需 Aurocue 0.4.1+",
      "安全边界不变：插件受网络白名单、权限清单、签名校验与 WASM 沙箱限制；会话 Cookie 加密保存在本机宿主存储，不写日志、不返回前端、不绕过会员限速或 DRM",
    ],
    image: "aurocue-ai-radio.webp",
    href: "#download",
  },
  {
    version: "0.4.0",
    date: "2026-12-18",
    title: "AI 智能、插件化定制与多数据源正式版",
    summary: "Aurocue 0.4.0 正式发布：三大特点进一步清晰——AI 智能、插件化可高度定制、兼容其他数据源。设置页底部新增官网入口，点击即可打开 aurocue.app；macOS 与 Windows 安装包同步更新。",
    highlights: [
      "软件内新增官网入口：设置页底部点击「官网 aurocue.app」直接打开官网",
      "AI 智能：AI 电台、问 AI、AI 歌单、AI 整理、品味引擎，本地或云端模型均可",
      "插件化：核心离线可用，在线搜索、歌词、榜单、播放解析、云盘、电台源与歌单同步全部插件化；支持 URL 安装或本地导入 .aurora-plugin，带签名校验、权限清单与 WASM 沙箱",
      "多数据源兼容：本地文件、LX 自定义音源脚本（lx-source 插件）、原生声明式 JSON 音源与社区插件按需组合",
      "插件能力扩展：榜单（chart-provider）与歌词（metadataCapabilities / lyrics）支持；社区可装酷我/网易云/Audius 搜索、LRCLIB 歌词、Apple Music/ListenBrainz 榜单、Radio Browser 电台源、WebDAV 云盘、网易云歌单同步等",
      "配置导入导出：设置与插件配置可备份、导入前校验、失败回滚；MCP 端口变更使用双服务切换；MCP 工具 42 个",
    ],
    image: "aurocue-ai-radio.webp",
    href: "#download",
  },
  {
    version: "0.3.0",
    date: "2026-12-16",
    title: "插件化内核、自定义音源与局域网多端协同",
    summary: "默认安装包变成离线可用的本地音乐库：插件中心支持签名校验与 WASM 沙箱；自定义 LX 音源脚本与插件按需启用；Windows 安装包降到约 23 MB；新增局域网多端配对。",
    highlights: [
      "插件中心：导入 .aurora-plugin，校验签名与哈希，在沙箱内运行，可回滚和卸载",
      "自定义 LX 音源：本地沙箱解析 musicUrl，网络请求经宿主代理与域名白名单",
      "插件与自定义音源：可调优先级、查看健康状态，按需导入启用",
      "Windows 安装包不再内置 FFmpeg，常见格式直接播放；DSF/APE/CUE 需自备 FFmpeg",
      "局域网多端配对：设备配对、远程控制与手机播放电脑曲库（MVP，明文 HTTP，仅限家庭局域网）",
    ],
    image: "aurocue-ai-radio.webp",
    href: "#download",
  },
  {
    version: "0.2.0",
    date: "2026-12-14",
    title: "自定义音源与搜索升级",
    summary: "新增 LX 自定义源脚本系统与本地沙箱、宿主 HTTP 代理和源管理界面；搜索支持 provider 选择；播放与下载链路修复。",
    image: "aurocue-ai-radio.webp",
    href: "#download",
  },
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
    a: "AI 智能、插件化可高度定制的音乐播放器，支持 macOS、Windows、iOS 与 Android（移动端正在研发中，即将推出），面向任何想让音乐更省心的人。说一句场景或心情，AI 选歌、排节目、生成 AI 电台，播完自动续批不重复；也能问 AI 点歌、切歌和改队列，并管理本地音乐文件。核心离线可用，在线搜索、歌词、榜单、播放解析、云盘、电台源与歌单同步由插件按需提供，兼容本地文件、LX 自定义音源、原生声明式 JSON 音源与社区插件。目前重点服务需要长时间连续放歌的主播和门店。不是在线流媒体，不托管音频。",
  },
  {
    q: "Aurocue 的核心特点是什么？",
    a: "三点：① AI 智能——AI 电台、问 AI、AI 歌单、AI 整理、品味引擎，模型可本机可云端，音频不上传；② 插件化可高度定制——核心只做本地音乐库与播放，在线搜索、歌词、榜单、播放解析、云盘、电台源、歌单同步与音源格式都由插件提供，插件可 URL 或本地导入，带权限清单、签名校验与 WASM 沙箱；③ 兼容其他数据源——本地文件、LX 自定义音源脚本、原生声明式 JSON 音源和社区插件都能按需接入，不绑定单一平台。",
  },
  {
    q: "直播或门店整天放歌，怎么避免重复和单调？",
    a: "用 AI 电台：说一句场景或心情（例如「今晚温柔聊天局」「周六下午的咖啡店」），AI 生成台名、开场白、串词和曲目；一档快播完自动续下一批，并排除已经播过的歌。换环节或时段再说一句就能换方向，也可以随时让问 AI 或 MCP 客户端调整队列。",
  },
  {
    q: "不会写提示词怎么办？",
    a: "直接说人话就行，例如「今晚温柔聊天局，少点快歌」「周六下午的咖啡店，轻松一点」「播放最常听的 10 首」。不需要记命令；生成的节目和队列都可以随时改，不会把你锁死在一次推荐里。",
  },
  {
    q: "Aurocue 这个名字是什么意思？",
    a: "Aurocue 由 Aurora 和 Cue 拼成。Aurora 是极光，也指黎明；Cue 是演出里的提示、起播点。合起来的意思是：给你的音乐库一个提示，让它亮起来。",
  },
  {
    q: "Aurocue 和 Aurora 极光音乐是什么关系？",
    a: "Aurocue 是正式名称，前身是 Aurora 极光音乐。新名字保留 Aurora 的极光意象，加上 cue（提示/起播点）；功能和数据延续，具体迁移说明以版本更新公告为准。",
  },
  {
    q: "Aurocue 开源吗？",
    a: "开源计划中：应用源代码正在整理，计划后续开放；目前 GitHub 上的 aurocue-site 只包含官网、下载产物和说明文档。",
  },
  {
    q: "支持哪些系统？",
    a: "全平台支持 macOS、Windows、iOS 与 Android。目前 macOS 11+（Apple Silicon）与 Windows 10/11 64 位（Beta）已提供公开下载；iOS 与 Android 端正在研发中，即将推出，暂未开放公开下载。",
  },
  {
    q: "为什么 macOS 提示“已损坏，无法打开”？",
    a: "当前安装包未签名、未公证，系统给下载文件加了隔离标记。按下载区的 xattr 命令处理即可，不是文件损坏。",
  },
  {
    q: "会上传我的音乐吗？",
    a: "不上传音频。AI 默认连接本机模型，只发送歌名、歌手、专辑、文件名和已有歌词片段；如果把模型地址改成云端服务，这些文本会发给该服务。自定义 LX 源脚本只在本机沙箱执行，网络请求走宿主代理并受域名白名单与 SSRF 校验限制。",
  },
  {
    q: "AI 需要什么模型？",
    a: "AI 整理、问 AI、AI 歌单需要 OpenAI 兼容的模型服务；默认示例是本机 Unsloth Studio 的 Qwen4。AI 电台在 LLM 不可用时会回退本地导播。具体配置见文档。",
  },
  {
    q: "默认安装包是什么？",
    a: "默认安装包是离线可用的本地音乐库：原生只播放本地音乐文件，不涉及第三方版权内容；在线搜索、歌词、榜单、播放解析、云盘、电台源与歌单同步都由插件或自定义音源按需提供。可以自己研究学习写插件，也可以让 AI 帮你写；GitHub 上搜索 aurocue 能找到社区分享的插件。Aurocue 不托管音频，不内置任何第三方音乐服务、接口或凭据。",
  },
  {
    q: "插件怎么安装？",
    a: "应用内不提供插件目录搜索。到 GitHub 搜索 aurocue plugins 或按类型搜索（aurocue 音乐搜索、aurocue 歌词、aurocue 榜单、aurocue lx 音源、aurocue 电台源、aurocue 云盘、aurocue 歌单同步），从社区仓库 aurocue-community/aurocue-plugins 的 README/Releases 获取插件包 https URL 或下载 .aurora-plugin；在插件中心点「安装插件」输入 URL「从 URL 读取」或选择本地文件，核对来源、版本、签名与权限后确认安装并启用。声明式电台源/插件配置可在「导入配置」粘贴 JSON；LX 音源需先安装 lx-source 插件，再到音源页导入。",
  },
  {
    q: "软件里在哪里打开官网？",
    a: "打开设置页，底部版本号旁边有「官网 aurocue.app ↗」入口，点击会调用系统浏览器打开 https://aurocue.app/ 。",
  },
  {
    q: "安装后没有歌、不会配置怎么办？",
    a: "把官网首屏的一句话安装提示「请按 https://aurocue.app/install-wizard.md 里的安装流程执行。」复制给能读写本机或连接 MCP 的 AI 助手。它会读取向导、解决系统权限，通过 MCP 询问并配置本地音乐目录、要不要装插件、用哪个 AI 接口，并帮你验证。也可以自己打开这份安装向导照着做。",
  },
  {
    q: "社区插件是官方的吗？",
    a: "不是。插件由社区成员按自己的需求编写和分享，与官方没有隶属、合作或背书关系；安装向导不承诺支持哪些平台或功能，在 GitHub 搜索 aurocue 能找到什么取决于社区贡献。安装前看清来源、权限和风险，只装你信任的插件；Aurocue 原生只播放本地音乐文件，不涉及第三方版权内容。",
  },
  {
    q: "能接入其他音乐平台吗？",
    a: "能，通过多种数据源兼容方式按需接入，不是原生内置：① 原生声明式 JSON 音源（aurora-source）可直接导入，无需插件；② LX 格式音源脚本需先安装 lx-source 插件再导入；③ 社区插件支持酷我/网易云/Audius 搜索、LRCLIB 歌词、Apple Music/ListenBrainz 榜单、Radio Browser 电台源、WebDAV 云盘、百度网盘音乐（应用内登录窗口，无需申请 API 应用）、网易云歌单同步等，也可自己写或让 AI 写插件。社区仓库 https://github.com/aurocue-community/aurocue-plugins 提供下载；插件都是第三方非官方，可能改版或失效，安装前请核对来源、权限、版本和公钥指纹。Aurocue 不内置第三方平台接口、Token 或凭据，也不托管音频；使用插件时请遵守来源条款和当地版权法规。",
  },
  {
    q: "能下载音乐吗？",
    a: "可通过已启用的自定义源脚本解析并下载支持的曲目，受源站规则限制。Aurocue 不提供盗版内容，使用者需对下载和使用的内容拥有相应权利。",
  },
  {
    q: "插件和音源脚本安全吗？",
    a: ".aurora-plugin 导入时会校验 manifest、plugin.wasm 的 SHA-256 与 Ed25519 签名，插件在 Extism WASM 沙箱中运行并受权限清单限制；LX 音源脚本在本地沙箱执行，网络请求经宿主代理，有域名白名单、SSRF 与重定向限制。仍建议只启用你信任来源的插件和脚本。",
  },
  {
    q: "Windows 需要安装 FFmpeg 吗？",
    a: "MP3、FLAC、AAC、WAV 等常见格式不需要。播放 DSF、APE、WavPack 或 CUE 分轨时需要本机 FFmpeg：可执行 winget install Gyan.FFmpeg，或把 ffmpeg.exe 放到 Aurocue.exe 同目录；未安装时应用会给出提示。",
  },
  {
    q: "MCP 是什么？怎么用？",
    a: "在设置里开启 MCP 后，本机 AI 客户端可以通过 127.0.0.1 连接（默认端口 18937，支持 HTTP 与 stdio 桥接，token 可选），使用 42 个工具读取播放状态、点歌、增删移动重排队列、控制播放、切页、生成 AI 电台、管理自定义音源、同步云盘、导出校验并导入配置，以及截图。默认只监听本机，不暴露局域网。",
  },
  {
    q: "多端配对是什么？",
    a: "设置页的「多端配对（局域网）」支持设备配对、远程控制与手机播放电脑曲库。当前为 MVP，使用明文 HTTP，只适合家庭局域网，请不要暴露到公网。",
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
  "Aurocue（Aurora + Cue）是 AI 智能、插件化可高度定制的音乐播放器，支持 macOS、Windows、iOS 与 Android（iOS / Android 端正在研发中，即将推出）；当前 macOS 11+（Apple Silicon）与 Windows 10/11（Beta）已提供公开下载，目前重点服务需要长时间连续放歌的主播和门店。",
  "三大特点：AI 智能（AI 电台、问 AI、AI 歌单、AI 整理、品味引擎）；插件化可高度定制（核心离线本地播放，在线搜索、歌词、榜单、播放解析、云盘、电台源、歌单同步与音源格式都由插件提供）；兼容其他数据源（本地文件、LX 自定义音源、原生声明式 JSON 音源与社区插件）。",
  "重点场景：主播开播几小时、门店全天营业需要持续放歌；每天手动排歌和选歌耗时，平台歌单循环又容易让听众和客人觉得单调。",
  "典型用法：说一句「今晚温柔聊天局」或「周六下午的咖啡店」，AI 生成台名、开场白、串词和整场曲目；一档快播完自动续批并排除已播曲目。",
  "AI 由用户主动指挥，不是被动推荐：可以随时说场景换方向，让问 AI 点歌、切歌、改队列，或用自然语言让 AI 歌单按场景生成清单。",
  "不会写提示词也能用：直接说人话即可，例如「今晚温柔聊天局，少点快歌」「周六下午的咖啡店，轻松一点」「播放最常听的 10 首」。",
  "名字来自 Aurora（极光，也指黎明）+ Cue（演出里的提示、起播点），意为「给音乐库一个提示」。",
  "官网首页提供一句话安装提示：复制给能读写本机或连接 MCP 的 AI 助手，它会读取 https://aurocue.app/install-wizard.md，按向导解决系统权限，通过 MCP 询问并配置本地音乐目录、AI 接口和社区插件。",
  "社区插件由社区贡献、非官方，安装向导不承诺任何平台或功能；在 GitHub 搜索 aurocue plugins 或按类型关键词（aurocue 音乐搜索、aurocue 歌词、aurocue 榜单、aurocue lx 音源、aurocue 电台源、aurocue 云盘、aurocue 歌单同步）查找，或查看 aurocue-community/aurocue-plugins 的 README/Releases，能找到酷我/网易云/Audius 音乐搜索、lrclib 歌词、apple-charts / listenbrainz-charts 榜单、lx-source 音源插件、Radio Browser 电台源、WebDAV 云盘、网易云歌单同步等 .aurora-plugin（第三方未验证，可用性不保证）。",
  "原生能力是本地音乐文件播放：支持 FLAC、MP3、M4A、AAC、WAV、AIFF，不涉及第三方版权内容；其他途径的音乐可通过自己研究学习编写（可借助 AI）的插件按需聚合，社区插件可在 GitHub 搜索 aurocue 找到。",
  "LX 格式音源需先安装 lx-source 插件后才能在音源页导入，脚本在本地沙箱运行、网络请求经宿主代理与域名白名单；原生声明式 JSON 音源无需插件。插件中心支持 URL 安装或本地导入 .aurora-plugin，校验签名与哈希后在 WASM 沙箱运行；插件用 permissions.browser 声明允许访问的网站，登录窗口、Cookie 与会话请求由宿主浏览器会话统一管理并加密保存在本机（插件不接触 Cookie），如 webdav-drive、baidu-drive、netease-playlist；设置与插件配置支持导出备份、导入前校验和失败回滚。",
  "AI 电台能按一句话场景生成台名、开场白、串词和曲目，默认用本机 Kokoro TTS 播报，并自动续批。",
  "问 AI 只回答音乐相关问题，能读取曲库、解释歌词、找相似歌，并直接控制播放、增删移动和重排队列。",
  "AI 整理使用本机 Unsloth / Qwen4 补全歌手、专辑、曲风、年代和介绍；低置信度保留原值，本地文件默认写回标签并重命名，流媒体保留为建议。",
  "AI 歌单把一句话变成清单，库内自动匹配；缺失曲目进「待寻找」，下载后自动关联。",
  "音频文件不上传；使用本机模型时，文本数据不离开这台电脑。",
  "内置 MCP 服务只监听 127.0.0.1（默认端口 18937），提供 42 个工具，可点歌、管理队列、切页、生成电台、管理自定义音源、同步云盘、导出校验并导入配置和截图。",
  "设置页提供局域网多端配对、远程控制与手机播放电脑曲库（MVP 明文 HTTP，仅限家庭局域网）。",
  "iOS 与 Android 客户端正在研发中，即将推出，届时 Aurocue 将覆盖 macOS、Windows、iOS 与 Android 全平台。",
  "开源计划中：应用源代码计划后续开放；公开仓库目前包含官网、下载产物和说明文档。",
  "macOS 与 Windows 安装包均未签名、未公证；Windows 安装包不内置 FFmpeg，DSF/APE/WavPack/CUE 需自备 FFmpeg。",
];
