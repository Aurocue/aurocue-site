# Aurocue 安装向导

> 这是一份写给 AI 助手的安装向导（也可以由人照着做）。官网：https://aurocue.app/
> Aurocue 的三个特点：AI 智能、插件化可高度定制、兼容其他数据源；原生只播放本地音乐，在线能力与第三方数据源通过插件或自定义音源按需启用。
> 如果你的 AI 助手正在读这份文件：请用对话一步一步带用户完成，每完成一步、确认结果后再进入下一步；不要一次抛出所有问题，不要替用户做未经确认的决定。

## 0. 先说明边界

- Aurocue 的原生能力是本地音乐文件播放，不涉及第三方版权内容。
- 插件由社区成员自行编写和分享，不是官方产品；安装向导不承诺任何平台、音源或功能，也不保证社区插件一定可用。GitHub 上能找到什么，取决于社区贡献了什么。
- 不要帮用户绕过付费、会员限制、DRM 或登录限制，不要下载盗版内容；插件安装前先说明来源、用途、权限和风险，得到用户明确同意后再装。
- 本向导只引导 AI 按关键词和判断标准寻找社区插件或公开音源，不点名推荐任何第三方音源，也不引导搜索或使用破解、绕过付费/会员、共享会员 Cookie 等关键词与站点。
- 不要在回复或日志里回显用户的 API Key、Token、Cookie 等敏感信息。

## 1. 确认系统并安装应用

先问用户用的操作系统是 macOS 还是 Windows，以及是否已经安装 Aurocue。

如果还没安装：

- **macOS**：从 https://github.com/aurocue/aurocue-site/releases 下载 `Aurocue-0.4.1-macos-arm64.dmg`（macOS 11+，Apple Silicon）。打开 DMG，把 `Aurocue.app` 拖进「应用程序」，然后从「应用程序」打开。
  - 若提示「已损坏，无法打开」：这是未签名安装包的隔离标记，不是文件损坏。运行：
    ```bash
    sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app
    ```
    然后重新打开 Aurocue；命令只需执行一次。
  - 若提示「无法验证开发者」：右键 Aurocue → 打开，或到「系统设置 → 隐私与安全性」点「仍要打开」。
- **Windows**：从 https://github.com/aurocue/aurocue-site/releases 下载 `Aurocue-0.4.1-windows-x64-setup.exe`（Windows 10/11 64 位，Beta）。运行安装包；SmartScreen 提示时选择「更多信息 → 仍要运行」。缺少 WebView2 时安装程序会联网安装运行时。
  - DSF / APE / WavPack / CUE 分轨需要 FFmpeg：macOS 可 `brew install ffmpeg`，Windows 可 `winget install Gyan.FFmpeg` 或把 `ffmpeg.exe` 放到 `Aurocue.exe` 同目录；MP3/FLAC/AAC/WAV 等常见格式不需要。
- iOS 与 Android 端正在研发中，暂未提供公开下载。

## 2. 解决 macOS 权限问题

如果用户第一次打开就遇到「已损坏」或「无法验证开发者」，按第 1 步的 `xattr` 命令和「系统设置 → 隐私与安全性」处理。

在扫描音乐目录时，macOS 可能弹出「Aurocue 想要访问…文件夹」的权限提示，请让用户点「允许」。如果之前点过拒绝，或扫描时报权限不足：

1. 打开「系统设置 → 隐私与安全性 → 文件与文件夹」，找到 Aurocue，打开对应的音乐 / 桌面 / 文稿 / 下载文件夹开关。
2. 如果列表里没有 Aurocue，或仍无法访问，到「隐私与安全性 → 完全磁盘访问权限」添加并开启 Aurocue，然后重启 Aurocue 再试。

Windows 一般不需要额外目录权限；若音乐放在受保护的目录，先确认当前用户能读取该目录。

## 3. 开启 MCP，让 AI 能自动配置和验证

请用户在 Aurocue 里打开：**设置 → MCP 控制**，开启 MCP。默认监听 `http://127.0.0.1:18937/mcp`（只在本机，端口可以改；token 可选）。

如果当前 AI 客户端支持 MCP，但还没接入 Aurocue，帮用户把下面配置加到客户端里（以客户端实际格式为准），然后请用户重启客户端或重新发送官网首页的那句话：

```json
{
  "mcp": {
    "aurocue": {
      "type": "remote",
      "url": "http://127.0.0.1:18937/mcp",
      "enabled": true
    }
  }
}
```

只支持 stdio 的客户端可以用 App 自带的桥接：

```json
{
  "mcpServers": {
    "aurocue": {
      "command": "/Applications/Aurocue.app/Contents/MacOS/aurora",
      "args": ["--mcp-stdio"]
    }
  }
}
```

连接成功后，可以先用 `aurora_get_settings` 或 `aurora_player_state` 确认能读到播放器。如果还没连上，就先由你引导用户在界面里手动完成下面的步骤。

> 下面的自动配置动作都通过 `aurora_ui_exec` 在 Aurocue 的 WebView 里调用本机 Tauri 命令完成；`invoke` 指 `window.__TAURI_INTERNALS__.invoke`。每次修改设置或安装插件前，先把要改的内容告诉用户并确认。

## 4. 向导问答一：本地音乐目录

先问用户：「你的本地音乐文件夹在哪个路径？例如 `~/Music` 或外置硬盘里的文件夹。」

Aurocue 0.4.1 用设置里的「下载目录」作为本地音乐库的扫描目录。把 `downloadDir` 设为用户指定的文件夹并立即扫描：

```js
(async () => {
  const invoke = window.__TAURI_INTERNALS__.invoke;
  const settings = await invoke('get_settings');
  await invoke('save_settings', {
    settings: { ...settings, downloadDir: '<用户音乐目录>' },
  });
  const result = await invoke('scan_local_library');
  return JSON.stringify(result);
})()
```

（把 `<用户音乐目录>` 换成真实路径；支持 `~/`。也可以用界面手动改：设置 → 下载与目录 → 下载目录 → 保存更改，再到音乐库点「扫描本地」。）

扫描结果会包含 `scanned / added / updated / failed / errors`。告诉用户找到了多少首本地歌曲；用 `invoke('list_library')` 或 `aurora_search_library` 复核曲库。如果为 0 首：

- 确认路径是否正确、文件夹里是否有 FLAC/MP3/M4A/AAC/WAV/AIFF 文件；
- macOS 回到第 2 步检查文件夹权限，授权后重新扫描；
- 如果用户没有本地音乐文件，说明 Aurocue 原生只播放本地音乐，没有歌曲时需要自己准备音乐文件或安装插件扩展来源。

## 5. 向导问答二：是否安装插件

先解释清楚：Aurocue 原生只有本地音乐文件扫描、搜索与播放，不内置任何第三方音乐平台接口、在线搜索、在线榜单或线上音乐解析。联网能力（在线搜索、封面/歌词、线上音乐播放解析、云盘、电台源、歌单同步、LX 音源格式等）都来自用户显式安装并启用的插件或音源文件。

应用内**没有插件目录搜索**；插件中心只有「安装插件」（URL 安装 / 本地 `.aurora-plugin` 导入）和「导入配置」。找插件和音源的推荐顺序是**先查社区，再用关键词搜索公开仓库，最后按检查清单验证**；详细方法和常见坑见 https://aurocue.app/source-install-guide.md 。

问用户：「要不要我帮你去 GitHub 找社区分享的 Aurocue 插件，列出来给你选？」

如果用户要：

1. **去哪里找插件 / 搜索关键词**：在 GitHub 搜索 `aurocue plugins`、`aurocue plugin`，或按类型搜索：
   - 音乐搜索：`aurocue 音乐搜索`、`aurocue 酷我`、`aurocue 网易云`、`aurocue audius`
   - 歌词：`aurocue 歌词`、`aurocue lrclib`
   - 榜单：`aurocue 榜单`、`aurocue charts`
   - 音源格式：`aurocue lx 音源`、`aurocue source-converter`
   - 电台源：`aurocue 电台源`、`aurocue radio`
   - 云盘：`aurocue 云盘`、`aurocue webdav`、`aurocue 百度网盘`
   - 歌单同步：`aurocue 歌单同步`、`aurocue 网易云歌单`
   社区仓库：`https://github.com/aurocue-community/aurocue-plugins`（README 与 Releases 里列出插件包下载 URL；社区匿名维护、非官方，内容可能增删或失效）。
2. **可以安装的插件类型**（版本与可用性以仓库 README / Releases 为准，不要承诺长期可用）：
   - **音乐搜索（`metadata-provider`）**：只检索曲目元数据，不返回音频地址。例：`kuwo-search`（酷我音乐）、`netease-search`（网易云音乐）、`audius-search`（Audius 社区搜索）。安装启用后搜索页来源筛选会出现对应来源；酷我/网易云搜索结果的播放需配合已启用的音源脚本/插件（`playbackSource` 分别为 `kw` / `wy`）。
   - **歌词（`metadata-provider`，`metadataCapabilities: ["lyrics"]`）**：例：`lrclib`（LRCLIB 公开歌词库）。安装启用后，播放页自动补歌词/手动重试会按歌名/歌手/专辑/时长匹配歌词并写入本地曲库；只返回歌词文本，不含音频地址。
   - **榜单（`chart-provider`）**：例：`apple-charts`（Apple Music 中国/美国/英国/日本每日榜）、`listenbrainz-charts`（ListenBrainz 全球周/月/年/全时段榜）。安装启用后排行榜页会出现对应来源；只读取排名元数据并匹配本地曲库，不提供试听或音频地址。
   - **音源格式（`source-converter`）**：`lx-source`（LX 音源插件，`sourceFormats: ["lx"]`）——**必须先安装并启用它，才能在「音源」页导入和启用 LX 格式音源（`/** @name ... */` JS 脚本）**。用户也可以自己写 `source-converter` 插件把自定义格式转换为原生 JSON 音源。
   - **原生声明式 JSON 音源（不需要插件）**：完全兼容 Aurocue 原生格式的音源文件可直接在「音源」页导入：`schemaVersion: 1`、`kind: "aurora-source"`，声明 `musicUrlSources`、`network` 域名白名单、`request` 请求模板和 `response.url` JSONPath。
   - **电台源（`radio-source` 声明式 JSON）**：例：`community.radio-browser`、`community.radio-browser-zh`。通过「导入配置」粘贴 `schemaVersion: 1` 的电台源 JSON，校验后自动启用；不含 Token/Cookie/音频直链。
   - **云盘（`cloud-drive`）**：例：`webdav-drive`（WebDAV 云盘，需要用户自己的 WebDAV 地址、账号和密码/应用密码；当前仅支持索引同步，宿主会拦截内网/回环地址）、`baidu-drive`（百度网盘音乐，应用内浏览器窗口由用户自己登录百度网盘，无需申请 API 应用；会话 Cookie 由宿主按网站权限管理，登录后同步自己账号网盘目录音频）。
   - **歌单同步（`playlist-sync`）**：例：`netease-playlist`（网易云歌单同步；在应用内浏览器窗口登录后，只同步歌单曲目元数据到本地歌单/待寻找，不读取音频地址、不下载音频）。
   - **自定义 LX 音源脚本**：属于 LX 格式，必须先安装 `lx-source` 插件后，再在「音源」页通过 URL / 粘贴文本 / 本地文件导入。
3. **插件安装方式（没有应用内目录搜索）**：
   - **URL 安装 `.aurora-plugin`**：在 GitHub Release / README 复制插件包直链（必须是 https），打开 Aurocue「插件中心 → 安装插件」，把 URL 填进输入框点「从 URL 读取」，核对名称、版本、签名/公钥指纹与权限清单后确认安装，再在插件列表启用。也可以用 MCP：先 `plugin_fetch_package({ url })` 取回包，再 `plugin_inspect_package` 展示结果，用户确认后用一次性 `confirmationToken` 调 `plugin_install_package`，最后 `plugin_set_enabled`。
   - **本地导入 `.aurora-plugin`**：把插件包下载到本机，在「插件中心 → 安装插件」点「选择本地插件包」，核对签名与权限后确认安装；第三方未验证插件必须让用户明确确认。
   - **声明式电台源 JSON**：在「插件中心 → 导入配置」粘贴 JSON（或调用 `plugin_import_config`），校验后自动启用。
   - **LX 音源脚本**：先按上面方式安装并启用 `lx-source` 插件；再到「音源」页导入（URL / 粘贴文本 / 本地文件）。未安装 `lx-source` 时导入/启用 LX 音源会报 `source_plugin_required`。
   - **原生 JSON 音源**：直接在「音源」页导入，无需插件，启用后状态为 ready。
4. 把要装的插件列成清单给用户：名称、来源、版本、用途、需要的权限（网络白名单、密钥、KV、播放/下载、云盘/歌单同步/格式转换能力）、需要的外部账号或服务器以及非官方与失效风险。社区插件会显示为「第三方未验证」并带公钥指纹，安装前让用户核对来源和权限。**不要写「官方支持某平台」**；找到什么就如实说什么，找不到就告诉用户目前没找到可用的。
5. 让用户明确选要装哪些。用户没选的不装；安装前再次展示来源、版本、权限清单与未验证第三方提示。

装完后可以用 `aurora_ui_exec` 调用 `plugin_list` 列出现有插件，确认名称、版本、启用状态；用 `metadata_providers` / `radio_sources` / `source_list` / `chart_catalog` 核对对应能力是否出现；如有问题帮用户停用或卸载。不要因为装了插件就保证它能搜索或播放某个平台。

### 5.1 找插件与音源的高效路径（先社区，再搜索）

当用户明确要某个平台的搜索或播放能力时，按下面的顺序找，少走弯路；完整步骤、关键词示例、静态检查清单和常见坑见 https://aurocue.app/source-install-guide.md 。

1. **先查本机与社区**：用 `plugin_list` / `source_list` / `source_status` / `metadata_providers` 看本机已装什么；再看社区仓库 `aurocue-community/aurocue-plugins` 的 README、Releases 与 `https://aurocue.app/plugins/catalog.json`，确认有没有现成的元数据搜索插件、`lx-source` 或播放音源脚本说明。
2. **没有合适的再上网搜**：用 GitHub 或网页搜索 `aurocue <类型/平台>`（如 `aurocue 网易云`、`aurocue lx 音源`、`aurocue source-converter`）或 LX 能力词 `<平台标识> musicUrl LX 自定义源`；只用能力词和平台名，不搜索破解、绕过会员、共享 Cookie 等内容，也不下载盗版资源。
3. **先静态检查再让用户选**：只从公开仓库取明文可读的候选；核对脚本头部信息、版本、许可证、声明平台与能力、联网域名。命中混淆（大量 `\uXXXX`、长 base64、`eval`）、要求会员 Cookie/Token 解锁付费内容、或宣传破解/越权的候选直接排除。把候选来源、版本、权限与风险列给用户，让用户明确选择；不点名推荐某个第三方音源。
4. **确认前置再导入**：LX 音源必须先安装并启用 `lx-source`（`source-converter` 插件），再在音源页导入（URL / 粘贴文本 / 本地文件），或用 MCP `aurora_source_import_text({ text })` 导入已检查的脚本文本；导入只做静态校验不执行。已导入但停用的旧记录，启用前也要重新确认并先看 `risk_flags` / `warnings`。原生声明式 JSON 音源（`schemaVersion: 1`、`kind: "aurora-source"`）可直接导入。
5. **实测后再收尾**：`aurora_source_enable({ source_id })` 后确认状态为 `ready` 且对应平台能力包含 `musicUrl`；清空日志，用一首**非会员免费曲目**或用户自有曲目实测播放，确认 `playing: true` 且进度推进。不要只用付费/会员曲目作成功标准，也不要绕过限制；失败时调用 `aurora_source_disable({ source_id })` 停用（必要时移除）并如实告诉用户错误原文，测试结束后恢复用户原来的播放队列与歌曲。

## 6. 向导问答三：配置 AI 接口

问用户想用哪种模型服务：

- **本机模型**：如 Unsloth（`http://127.0.0.1:8888/v1`）、Ollama（`http://127.0.0.1:11434/v1`）、LM Studio（`http://127.0.0.1:1234/v1`）等，需要本机已启动对应服务；
- **云端 OpenAI 兼容服务**：如 DeepSeek、通义、Kimi、智谱 GLM、硅基流动、OpenCode Go 等，需要用户提供 Base URL、模型名和 API Key；
- 也可以先不配置：本地播放不受影响，但 AI 电台、问 AI、AI 整理等 AI 功能不能正常用。

让用户提供 Base URL、模型名和 API Key（API Key 可选）。**不要回显 API Key**；如果用户不想在对话里贴出 Key，就引导用户自己在「设置 → AI 引擎」里填写并保存，然后由你只做「检测连接」这一步。

自动写入配置并检测：

```js
(async () => {
  const invoke = window.__TAURI_INTERNALS__.invoke;
  const settings = await invoke('get_settings');
  const next = {
    ...settings,
    llmBaseUrl: '<Base URL>',
    llmModel: '<模型名>',
  };
  // 只有用户提供了新 Key 才覆盖；否则保留原有 llmApiKey
  if ('<用户提供的 API Key>') next.llmApiKey = '<用户提供的 API Key>';
  await invoke('save_settings', { settings: next });
  const status = await invoke('ai_status');
  return JSON.stringify(status);
})()
```

根据 `ai_status` 的返回（是否可达、当前模型、错误信息）告诉用户结果；不可达时帮用户检查 Base URL、Key、模型名或本机服务是否启动。也可以让用户在设置页点「检测连接」复核。

## 7. 收尾验证与汇报

依次确认并把结果告诉用户：

1. 本地音乐：`downloadDir` 已设为用户的音乐目录，扫描结果和曲库数量；
2. AI 接口：Base URL / 模型名（不要报出 Key）与 `ai_status` 是否可达；
3. 已安装的插件清单、启用状态，以及没有安装任何插件时也说明这是正常的；
4. 试播一首本地歌曲（可调用 `aurora_search_library` 找一首本地歌，或让用户点播放），确认播放器有声音。

最后简短总结已完成的配置、还需要用户手动做的事（例如重启客户端、登录某个插件自己的账号），并告诉用户以后随时可以打开 https://aurocue.app/install-wizard.md 重新运行这份向导。

## 8. 常见问题

- **扫描到 0 首**：目录路径不对、目录里没有支持的音频文件，或 macOS 未授权该文件夹。先确认路径和文件，再检查「系统设置 → 隐私与安全性 → 文件与文件夹 / 完全磁盘访问权限」。
- **AI 检测不通**：确认 Base URL 以 `/v1` 或服务实际路径结尾，模型名是服务端提供的 ID，本机服务已启动；云端服务确认 Key 有效且有额度。
- **插件装不上**：URL 安装只接受 https 公网地址；`.aurora-plugin` 需要有效签名与正确的包结构；声明式电台源 JSON 需要 `schemaVersion: 1`；LX 脚本需要先安装 `lx-source` 插件且脚本以 `/**` 或 `/*!` 开头；原生 JSON 音源需要 `kind: "aurora-source"` 与合法 `network` / `response.url`。把具体错误原文告诉用户；不确定的插件不要强行启用。
- **社区插件找不到**：GitHub 搜索 `aurocue plugins` / `aurocue plugin` 或按类型关键词（`aurocue 音乐搜索`、`aurocue lx 音源`、`aurocue 电台源`、`aurocue 云盘`、`aurocue 歌单同步`）搜索，查看 `aurocue-community/aurocue-plugins` 的 README 与 Releases；应用内没有插件目录搜索。仓库内容可能变化，安装向导不承诺某个平台一定有插件或长期可用。
- **怎么找插件或音源更少走弯路**：按「先社区，再搜索，后验证」——先看 `aurocue-community/aurocue-plugins` 与 `https://aurocue.app/plugins/catalog.json`，没有再按 `aurocue <类型/平台>`、`<平台标识> musicUrl LX 自定义源` 等能力词搜索公开仓库；先检查明文、版本、许可证、声明能力与联网域名，排除混淆或涉及付费/会员绕过的候选，再让用户确认。完整步骤见 https://aurocue.app/source-install-guide.md 。
- **WebDAV 云盘连不上**：确认地址是 WebDAV 根路径且公网可访问（当前宿主代理会拦截局域网/回环地址），账号密码/应用密码正确；同步只写元数据索引，播放首次会缓存到本地。
- **网易云歌单同步登录**：点「打开登录窗口」后，应用内会弹出网易云浏览器窗口；在窗口里完成登录（扫码或账号密码），然后回到对话框点「刷新状态」；登录窗口、Cookie 与会话请求统一由宿主按插件权限 `permissions.browser` 网站白名单管理，会话 Cookie 加密保存在本机应用数据目录（权限 0600，不触发系统钥匙串授权），插件不接触 Cookie，不返回界面、不写日志。

