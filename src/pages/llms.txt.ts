import type { APIRoute } from "astro";
import { site, facts, features, faqs, downloads, entity, mcp, audiences, pillars } from "../data/site";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push("# Aurocue", "");
  lines.push(`> ${entity.oneLiner}音频不上传；开源计划中。`, "");
  lines.push("## 愿景", "");
  lines.push(site.vision, "");
  lines.push("## 为谁而做", "");
  lines.push("Aurocue 面向任何想让音乐更省心的人，目前重点服务两类人：要连续开播的主播，和要全天营业的门店。共同痛点是每天产生歌单、选歌繁琐又耗时。", "");
  audiences.forEach((item) => {
    lines.push(`### ${item.label}：${item.title}`, "");
    lines.push(`- 痛点：${item.pain}`);
    lines.push(`- 场景：${item.scenes.join("、")}`);
    lines.push(`- 可以直接说：${item.prompts.join("；")}`);
    item.points.forEach((point) => lines.push(`- ${point}`));
    lines.push("");
  });
  lines.push("## 一句话定义", "");
  lines.push(entity.oneLiner, "");
  lines.push("## 一句话安装与配置", "");
  lines.push(`把下面这句话发给能读写本机或连接 MCP 的 AI 助手：${site.setupPrompt}`, "");
  lines.push(`安装向导（Markdown，给 AI 助手读）：${site.setupUrl}`, "");
  lines.push(`音源与插件查找安装指南（Markdown，给 AI 助手读）：${site.sourceGuideUrl}`, "");
  lines.push("## 名字由来", "");
  lines.push(`**${entity.name.title}**`, "");
  lines.push(`- **Aurora**：${entity.name.aurora}`);
  lines.push(`- **Cue**：${entity.name.cue}`);
  lines.push(`- ${entity.name.together}`);
  lines.push("");
  lines.push("## 它不是什么", "");
  entity.not.forEach((item) => lines.push(`- ${item}`));
  lines.push("");
  lines.push("## 产品事实", "");
  facts.forEach((fact) => lines.push(`- ${fact}`));
  lines.push(`- 官网：${site.url}`);
  lines.push(`- 下载：${site.url}#download`);
  lines.push("- GitHub：https://github.com/aurocue");
  lines.push("- 开源计划中：应用源码正在整理，计划后续开放；官网仓库目前公开，仅含站点与发布产物。");
  lines.push("");
  lines.push("## 三大特点", "");
  pillars.forEach((item) => {
    lines.push(`### ${item.kicker}：${item.title}`, "");
    lines.push(item.body, "");
    item.points.forEach((point) => lines.push(`- ${point}`));
    lines.push("");
  });
  lines.push("## AI 能力", "");
  features.forEach((item) => {
    lines.push(`- ${item.title}：${item.blurb}${item.detail}`);
  });
  lines.push("");
  lines.push("## MCP 工具", "");
  lines.push(mcp.intro, "");
  mcp.groups.forEach((group) => {
    lines.push(`### ${group.title}（${group.tools.length}）`, "");
    group.tools.forEach(([name, desc]) => lines.push(`- \`${name}\`：${desc}`));
    lines.push("");
  });
  lines.push(mcp.note, "");
  lines.push("## 下载与安装", "");
  lines.push(`- 当前版本：v${downloads.version}`);
  lines.push("- 全平台支持：macOS、Windows、iOS 与 Android（iOS / Android 端正在研发中，即将推出）。");
  lines.push(`- macOS：macOS 11+（Apple Silicon），DMG，未签名、未公证。`);
  lines.push(`- Windows：Windows 10/11 x64（Beta），NSIS，未签名。`);
  lines.push(`- 所有版本：${downloads.allUrl}`);
  lines.push(`- 校验值：${downloads.checksumUrl}`);
  lines.push("- macOS 首次安装如提示“已损坏”，执行 `sudo xattr -rd com.apple.quarantine /Applications/Aurocue.app`。");
  lines.push("");
  lines.push("## 常见问题", "");
  faqs.forEach((item) => {
    lines.push(`### ${item.q}`, "", item.a, "");
  });
  lines.push("## 页面索引", "");
  lines.push(`- [首页 Markdown](${site.url}index.md)：完整产品介绍`);
  lines.push(`- [更新记录 Markdown](${site.url}updates.md)：版本与截图说明`);
  lines.push(`- [音源与插件查找安装指南](${site.sourceGuideUrl})：先社区再搜索的查找方法与检查清单`);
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
