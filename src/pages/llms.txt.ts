import type { APIRoute } from "astro";
import { site, facts, features, faqs, downloads } from "../data/site";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push("# Aurocue", "");
  lines.push(
    "> Aurocue 是一个本地优先的 AI 音乐库，面向 macOS 与 Windows。它把本地文件、百度网盘和第三方无损音源整理成可搜索、可播放的库，并用 AI 完成标签整理、发现、电台、歌单和播放控制。音频不上传；应用源代码私有。",
    "",
  );
  lines.push("## 产品事实", "");
  facts.forEach((fact) => lines.push(`- ${fact}`));
  lines.push("- 官网：https://aurocue.github.io/aurocue-site/");
  lines.push("- 下载：https://aurocue.github.io/aurocue-site/#download");
  lines.push("- GitHub：https://github.com/aurocue");
  lines.push("- 许可：应用源码私有；官网仓库公开，仅含站点与发布产物。");
  lines.push("");
  lines.push("## AI 能力", "");
  features.forEach((item) => {
    lines.push(`- ${item.title}：${item.blurb}${item.detail}`);
  });
  lines.push("");
  lines.push("## 下载与安装", "");
  lines.push(`- 当前版本：v${downloads.version}`);
  lines.push(`- macOS：macOS 11+（Apple Silicon），DMG，未签名、未公证。`);
  lines.push(`- Windows：Windows 10/11 x64（Beta）；0.1.0 暂未提供安装包，后续在 Releases 发布。`);
  lines.push(`- 所有版本：${downloads.allUrl}`);
  lines.push(`- 校验值：${downloads.checksumUrl}`);
  lines.push("- macOS 首次安装如提示“已损坏”，执行 `sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app`。");
  lines.push("");
  lines.push("## 常见问题", "");
  faqs.forEach((item) => {
    lines.push(`### ${item.q}`, "", item.a, "");
  });
  lines.push("## 页面索引", "");
  lines.push("- [首页 HTML](https://aurocue.github.io/aurocue-site/)");
  lines.push("- [首页 Markdown](https://aurocue.github.io/aurocue-site/index.md)：完整产品介绍");
  lines.push("- [更新记录 Markdown](https://aurocue.github.io/aurocue-site/updates.md)：版本与截图说明");
  lines.push("- [GitHub 组织](https://github.com/aurocue)");
  lines.push("- [Release 下载](https://github.com/aurocue/aurocue-site/releases)");
  lines.push("");
  lines.push("## 更新策略", "");
  lines.push(
    "每次版本发布同步更新本文件、`index.md` 和首页；更新条目包含版本号、日期、变更说明和 MCP 截图。不要引用未上线能力。",
    "",
  );
  lines.push(`最后更新：${new Date().toISOString().slice(0, 10)}`, "");

  const body = lines.join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
