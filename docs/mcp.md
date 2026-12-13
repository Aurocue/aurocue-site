# MCP 控制

Aurocue 内置一个只监听本机的 MCP 服务。开启后，本机 AI 客户端可以读取播放状态、点歌、控制播放、切换页面、生成 AI 电台，并用 WebView 快照截取当前界面（不需要系统屏幕录制权限）。

## 开启

1. 打开 Aurocue → 设置 → MCP 控制。
2. 开启服务；默认地址是 `http://127.0.0.1:18937/mcp`。
3. 需要鉴权时设置 token；HTTP 请求带 `Authorization: Bearer <token>`。
4. 在客户端里添加 remote MCP，URL 填上面的地址。

## 常用工具

- `aurora_player_state`：当前曲目、播放状态、进度、音量、接下来 8 首。
- `aurora_search_library` / `aurora_play_query`：搜索曲库并播放。
- `aurora_navigate`：切换页面（discover / library / insights / ai / settings / now-playing 等）。
- `aurora_screenshot`：截取当前界面，返回 PNG 和保存路径。
- `aurora_start_radio`：用一句话生成 AI 电台并开播。

> 当前版本的 MCP 工具名和部分环境变量仍沿用 `aurora_*` / `AURORA_*`，后续版本会统一为 Aurocue；以设置页实际显示的配置为准。

## 边界

- 只监听 `127.0.0.1`，不要映射到公网。
- 只支持单实例 App；多开时后开的实例可能占用端口失败。
- `aurora_start_radio` 要等 LLM 排完歌才返回，客户端超时设长一点。
