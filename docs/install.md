# 安装 Aurocue

当前版本：v0.3.0。默认安装包是离线可用的本地音乐库，不内置百度网盘、网易云等第三方音乐服务插件或音源脚本；自定义音源、电台源和插件需自行导入并启用。

## macOS

要求：macOS 11+，Apple Silicon（arm64）。

1. 从 [Releases](https://github.com/aurocue/aurocue-site/releases) 下载 `Aurocue-0.3.0-macos-arm64.dmg`。
2. 打开 DMG，把 `Aurocue.app` 拖进「应用程序」。
3. 如果提示“已损坏，无法打开”，执行：

   ```bash
   sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app
   ```

   然后重新打开。当前安装包未签名、未公证，这是下载隔离标记，不是文件损坏。
4. 首次打开后，在设置里选择音乐目录和 AI 模型；需要在线音源、电台或插件时再导入并启用。

播放 DSF、APE、WavPack 或 CUE 分轨需要本机 FFmpeg（`brew install ffmpeg`）；MP3、FLAC、AAC、WAV 等常见格式不需要。

## Windows

要求：Windows 10/11 64 位。当前为 Beta。

1. 从 Releases 下载 `Aurocue-0.3.0-windows-x64-setup.exe`。
2. 运行 NSIS 安装包；SmartScreen 提示时选择“更多信息 → 仍要运行”。
3. MP3、FLAC、AAC、WAV 等常见格式可直接播放；DSF、APE、WavPack 或 CUE 分轨需先安装 FFmpeg：执行 `winget install Gyan.FFmpeg`，或把 `ffmpeg.exe` 放到 `Aurocue.exe` 同目录。
4. 安装包通过 WebView2 引导程序按需安装运行时；缺少 WebView2 的机器在安装时需要联网。

## 数据位置

数据库、下载目录和日志都在本机。具体路径以设置页为准；卸载应用通常不会删除已经下载到音乐目录的文件。
