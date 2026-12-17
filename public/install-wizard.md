# Aurocue 安装向导

> 这是一份写给 AI 助手的安装向导（也可以由人照着做）。官网：https://aurocue.app/
> 如果你的 AI 助手正在读这份文件：请用对话一步一步带用户完成，每完成一步、确认结果后再进入下一步；不要一次抛出所有问题，不要替用户做未经确认的决定。

## 0. 先说明边界

- Aurocue 的原生能力是本地音乐文件播放，不涉及第三方版权内容。
- 插件由社区成员自行编写和分享，不是官方产品；安装向导不承诺任何平台、音源或功能，也不保证社区插件一定可用。GitHub 上能找到什么，取决于社区贡献了什么。
- 不要帮用户绕过付费、会员限制、DRM 或登录限制，不要下载盗版内容；插件安装前先说明来源、用途、权限和风险，得到用户明确同意后再装。
- 不要在回复或日志里回显用户的 API Key、Token、Cookie 等敏感信息。

## 1. 确认系统并安装应用

先问用户用的操作系统是 macOS 还是 Windows，以及是否已经安装 Aurocue。

如果还没安装：

- **macOS**：从 https://github.com/aurocue/aurocue-site/releases 下载 `Aurocue-0.3.0-macos-arm64.dmg`（macOS 11+，Apple Silicon）。打开 DMG，把 `Aurocue.app` 拖进「应用程序」，然后从「应用程序」打开。
  - 若提示「已损坏，无法打开」：这是未签名安装包的隔离标记，不是文件损坏。运行：
    ```bash
    sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app
    ```
    然后重新打开 Aurocue；命令只需执行一次。
  - 若提示「无法验证开发者」：右键 Aurocue → 打开，或到「系统设置 → 隐私与安全性」点「仍要打开」。
- **Windows**：从 https://github.com/aurocue/aurocue-site/releases 下载 `Aurocue-0.3.0-windows-x64-setup.exe`（Windows 10/11 64 位，Beta）。运行安装包；SmartScreen 提示时选择「更多信息 → 仍要运行」。缺少 WebView2 时安装程序会联网安装运行时。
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

Aurocue 0.3.0 用设置里的「下载目录」作为本地音乐库的扫描目录。把 `downloadDir` 设为用户指定的文件夹并立即扫描：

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

先解释清楚：插件是扩展来源和玩法的唯一方式；Aurocue 原生只有本地音乐播放，不内置任何第三方音乐平台接口。社区插件非官方、不保证可用，是否安装、装哪个由用户自己决定。

问用户：「要不要我帮你去 GitHub 找社区分享的 Aurocue 插件，列出来给你选？」

如果用户要：

1. **优先在应用内搜索**：让用户打开 Aurocue 的 **插件中心 → 搜索插件**（或 **电台** 页 → 搜索插件），应用会读取 `https://aurocue.app/plugins/catalog.json`（社区索引，条目与下载地址以当时目录为准），列出可安装的社区电台源、音乐平台搜索、云盘与歌单同步插件；点「安装」后在应用内核对来源、版本、权限与未验证第三方提示，再点「确认安装并启用」。**不要先打开 GitHub 网页让用户去网页上找/装插件**；安装动作留在应用内完成。
2. 如果应用内目录暂时加载失败，或用户想找目录之外的插件，再退回 GitHub 搜索 `aurocue plugins`、`aurocue plugin`、`aurocue 电台源`、`aurocue lx 音源` 等关键词，查看社区仓库 `https://github.com/aurocue-community/aurocue-plugins` 的 README 与 Releases（社区匿名维护、非官方仓库，内容可能增删或失效）。
3. 目前社区仓库/应用内目录实际出现过的插件类型（版本和可用性以页面为准，不要承诺长期可用）：
   - **电台源**：`community.radio-browser`（Radio Browser 电台源）与 `community.radio-browser-zh`（Radio Browser 华语电台）；安装启用后才会联网请求 `all.api.radio-browser.info` 的公开目录，不含 Token / Cookie / 音频直链。
   - **音乐平台搜索/播放插件**：例如 `audius-search.aurora-plugin`（Audius 社区搜索，第三方公开曲目元数据；搜索只返回元数据，播放由宿主校验域名并代理音频流）。
   - **云盘插件**：例如 `webdav-drive.aurora-plugin`（WebDAV 云盘；需要用户自己提供 WebDAV 地址、账号和密码/应用密码，当前只支持索引同步，宿主会拦截内网/回环地址）。
   - **歌单同步插件**：例如 `netease-playlist.aurora-plugin`（网易云歌单同步（社区）；点「打开登录窗口」在应用内弹出网易云登录窗口，在窗口里登录后点「刷新状态」，只同步歌单曲目元数据到本地歌单/待寻找，不读取音频地址、不下载音频）。
   仓库里也可能有 `light-source.js`（LX 自定义源脚本）；查看 README 确认实际文件名、版本和说明。
4. 把要装的插件列成清单给用户：名称、来源、版本、用途、需要的权限（网络白名单、密钥、KV、播放/下载、云盘或歌单同步能力）、需要的外部账号或服务器（如 WebDAV、网易云账号）以及非官方与失效风险。社区插件会显示为「第三方未验证」并带公钥指纹，安装前让用户核对来源和权限。**不要写「官方支持某平台」**；找到什么就如实说什么，找不到就告诉用户目前没找到可用的。
5. 让用户明确选要装哪些。用户没选的不装；安装前再次展示来源、版本、权限清单与未验证第三方提示。

按插件类型安装：

- **声明式电台源 JSON（含 `schemaVersion: 1`）**：把 JSON 内容直接传给本机命令（会自动校验并启用）：
  ```js
  (async () => {
    const invoke = window.__TAURI_INTERNALS__.invoke;
    const payload = /* 从插件文件读取并解析的 JSON 对象 */;
    const outcome = await invoke('plugin_import_config', { pluginId: null, payload });
    return JSON.stringify(outcome);
  })()
  ```
  装完调用 `invoke('radio_sources')` 确认电台源已出现。
- **LX 自定义源脚本（`.js`，以 `/**` 或 `/*!` 开头）**：调用 MCP 工具 `aurora_source_import_text({ text })` 导入，记下返回的 `record.id`，再调用 `aurora_source_enable({ source_id })`；用 `aurora_source_status` 和 `aurora_source_logs` 检查是否正常。失败就告诉用户错误并建议停用。
- **`.aurora-plugin` 插件包**：把文件下载到本机，优先让用户在「插件中心 → 导入插件包」里选择文件，在弹窗里核对签名、公钥指纹和权限清单后确认安装；或者用户同意后由你调用 `plugin_inspect_package` 展示检查结果，用户确认后再用返回的一次性 `confirmationToken` 调用 `plugin_install_package`，最后调用 `plugin_set_enabled` 启用。第三方未验证插件必须让用户明确确认。

装完后可以用 `aurora_ui_exec` 调用 `plugin_list` 列出现有插件，确认名称、版本、启用状态；如有问题帮用户停用或卸载。不要因为装了插件就保证它能搜索或播放某个平台。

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
- **插件装不上**：`.aurora-plugin` 需要有效签名与正确的包结构；声明式电台源 JSON 需要 `schemaVersion: 1`；LX 脚本需要以 `/**` 或 `/*!` 开头。把具体错误原文告诉用户；不确定的插件不要强行启用。
- **社区插件找不到**：GitHub 搜索 `aurocue`，查看 `aurocue-community/aurocue-plugins` 的 README 与 Releases，或在 Issues / Discussions 里问；仓库内容可能变化，安装向导不承诺某个平台一定有插件或长期可用。
- **WebDAV 云盘连不上**：确认地址是 WebDAV 根路径且公网可访问（当前宿主代理会拦截局域网/回环地址），账号密码/应用密码正确；同步只写元数据索引，播放首次会缓存到本地。
- **网易云歌单同步登录**：点「打开登录窗口」后，应用内会弹出网易云登录窗口；在窗口里完成登录（扫码或账号密码），然后回到对话框点「刷新状态」；宿主会把该窗口里该插件白名单域名的登录 Cookie 交给插件保存到本机加密存储（应用数据目录，权限 0600，不触发系统钥匙串授权），不返回界面、不写日志。


> 在线搜索（酷我音乐 / 网易云音乐 / Audius）由社区插件提供：在「插件中心 → 搜索插件」安装并启用 `kuwo-search` / `netease-search`；核心播放器只提供本地音乐库搜索与播放。播放线上曲目需在「音源」页导入并启用对应 LX 自定义源脚本（`kw` / `wy`）。
