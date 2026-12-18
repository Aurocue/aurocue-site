# 安装 Aurocue

当前版本：v0.4.1。原生能力是本地音乐文件播放，不涉及第三方版权内容；插件、自定义音源与电台源按需导入启用。

## 一句话让 AI 帮你安装和配置

复制官网首页的安装提示发给能读写本机或连接 MCP 的 AI 助手，它会读取安装向导 https://aurocue.app/install-wizard.md，按步骤解决 macOS 权限问题，通过 MCP 询问并配置本地音乐目录、AI 接口和社区插件，再验证结果：

> 请按 https://aurocue.app/install-wizard.md 里的安装流程执行。

## macOS

要求：macOS 11+，Apple Silicon（arm64）。

1. 从 [Releases](https://github.com/aurocue/aurocue-site/releases) 下载 `Aurocue-0.4.1-macos-arm64.dmg`。
2. 打开 DMG，把 `Aurocue.app` 拖进「应用程序」。
3. 如果提示“已损坏，无法打开”，执行：

   ```bash
   sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app
   ```

   然后重新打开。当前安装包未签名、未公证，这是下载隔离标记，不是文件损坏。
4. 首次打开后，在设置「下载与目录」把「下载目录」设为你的音乐文件夹并保存，再到音乐库点「扫描本地」；也可以直接用上面的 AI 安装向导完成。需要扩展能力时，在插件中心通过 URL 或本地 `.aurora-plugin` 导入插件并启用；应用内没有插件目录搜索，可在 GitHub 搜索 `aurocue plugins` 或按类型关键词（`aurocue 音乐搜索`、`aurocue 歌词`、`aurocue 榜单`、`aurocue lx 音源`、`aurocue 电台源`、`aurocue 云盘`、`aurocue 歌单同步`）查找，或查看 `aurocue-community/aurocue-plugins` 的 README/Releases。完整的查找顺序、关键词示例与检查清单见 [音源与插件查找安装指南](https://aurocue.app/source-install-guide.md)（先社区、再搜索、后验证）。

播放 DSF、APE、WavPack 或 CUE 分轨需要本机 FFmpeg（`brew install ffmpeg`）；MP3、FLAC、AAC、WAV 等常见格式不需要。

## Windows

要求：Windows 10/11 64 位。当前为 Beta。

1. 从 Releases 下载 `Aurocue-0.4.1-windows-x64-setup.exe`。
2. 运行 NSIS 安装包；SmartScreen 提示时选择“更多信息 → 仍要运行”。
3. MP3、FLAC、AAC、WAV 等常见格式可直接播放；DSF、APE、WavPack 或 CUE 分轨需先安装 FFmpeg：执行 `winget install Gyan.FFmpeg`，或把 `ffmpeg.exe` 放到 `Aurocue.exe` 同目录。
4. 安装包通过 WebView2 引导程序按需安装运行时；缺少 WebView2 的机器在安装时需要联网。

## 数据位置

数据库、下载目录和日志都在本机。具体路径以设置页为准；卸载应用通常不会删除已经下载到音乐目录的文件。
