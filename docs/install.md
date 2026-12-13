# 安装 Aurocue

## macOS

要求：macOS 11+，Apple Silicon（arm64）。

1. 从 [Releases](https://github.com/aurocue/aurocue-site/releases) 下载 `Aurocue-*-macos-arm64.dmg`。
2. 打开 DMG，把 `Aurocue.app` 拖进「应用程序」。
3. 如果提示“已损坏，无法打开”，执行：

   ```bash
   sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app
   ```

   然后重新打开。当前安装包未签名、未公证，这是下载隔离标记，不是文件损坏。
4. 首次打开后，在设置里选择音乐目录、音源 Token 和 AI 模型。

## Windows

要求：Windows 10/11 64 位。当前为 Beta。

0.1.0 暂未提供 Windows 安装包，后续在 Releases 发布。

发布后：

1. 从 Releases 下载 `Aurocue-*-windows-x64-setup.exe`。
2. 运行 NSIS 安装包；SmartScreen 提示时选择“更多信息 → 仍要运行”。
3. 百度网盘等依赖网页登录的功能尚未在 Windows 实机完整验证。

## 数据位置

数据库、下载目录和日志都在本机。具体路径以设置页为准；卸载应用通常不会删除已经下载到音乐目录的文件。
