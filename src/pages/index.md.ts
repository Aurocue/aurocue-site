import type { APIRoute } from "astro";
import {
  site,
  features,
  deepDives,
  sources,
  comparison,
  downloads,
  updates,
  faqs,
  facts,
  entity,
  mcp,
  audiences,
  pillars,
} from "../data/site";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push("# Aurocue", "");
  lines.push(`> ${site.tagline}。面向 macOS 与 Windows 的 AI 音乐播放器。`, "");
  lines.push(`> 完整文档索引请参见 [llms.txt](${site.url}llms.txt)`, "");
  lines.push("## 愿景", "");
  lines.push(site.vision, "");
  lines.push("## 为谁而做", "");
  lines.push("每天都要产生歌单、要选歌，这件事繁琐又耗时。Aurocue 面向任何想让音乐更省心的人，目前重点服务两类人：要连续开播的主播，和要全天营业的门店。", "");
  audiences.forEach((item) => {
    lines.push(`### ${item.label}：${item.title}`, "");
    lines.push(item.pain, "");
    lines.push(`适用场景：${item.scenes.join("、")}`, "");
    lines.push("你可以说：", "");
    item.prompts.forEach((prompt) => lines.push(`- ${prompt}`));
    lines.push("");
    item.points.forEach((point) => lines.push(`- ${point}`));
    lines.push("");
  });
  lines.push("## Aurocue 是什么", "");
  lines.push(entity.oneLiner, "");
  entity.definition.forEach((paragraph) => lines.push(paragraph, ""));
  lines.push("## Aurocue 的名字从哪来", "");
  lines.push(`**${entity.name.title}**`, "");
  lines.push(`- **Aurora**：${entity.name.aurora}`);
  lines.push(`- **Cue**：${entity.name.cue}`);
  lines.push(`- ${entity.name.together}`);
  lines.push("");
  lines.push("它不是什么：", "");
  entity.not.forEach((item) => lines.push(`- ${item}`));
  lines.push("");
  lines.push("## 产品事实", "");
  facts.forEach((fact) => lines.push(`- ${fact}`));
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
    lines.push(`### ${item.title}`, "", item.blurb, "", item.detail, "");
  });
  deepDives.forEach((item) => {
    lines.push(`### ${item.title}`, "", item.body, "");
    item.points.forEach((point) => lines.push(`- ${point}`));
    lines.push("");
  });
  lines.push("## MCP 工具", "");
  lines.push(mcp.intro, "");
  mcp.groups.forEach((group) => {
    lines.push(`### ${group.title}（${group.tools.length}）`, "");
    group.tools.forEach(([name, desc]) => lines.push(`- \`${name}\`：${desc}`));
    lines.push("");
  });
  lines.push(mcp.note, "");
  lines.push("## 支持的音乐来源", "");
  lines.push("| 来源 | 能做什么 | 边界 |", "|---|---|---|");
  sources.forEach(([name, what, limit]) => lines.push(`| ${name} | ${what} | ${limit} |`));
  lines.push("");
  lines.push("## 和普通播放器有什么不同", "");
  lines.push("| 维度 | 普通本地播放器 | 在线流媒体 | Aurocue |", "|---|---|---|---|");
  comparison.forEach(([dim, local, stream, ours]) =>
    lines.push(`| ${dim} | ${local} | ${stream} | ${ours} |`),
  );
  lines.push("");
  lines.push("## 一句话安装与配置", "");
  lines.push(`把下面这句话发给能读写本机或连接 MCP 的 AI 助手：${site.setupPrompt}`, "");
  lines.push(`安装向导（Markdown，给 AI 助手读）：${site.setupUrl}`, "");
  lines.push(`音源与插件查找安装指南（Markdown，给 AI 助手读）：${site.sourceGuideUrl}`, "");
  lines.push("## 下载与安装", "");
  lines.push(`当前版本：v${downloads.version}`, "");
  lines.push("- 全平台支持：macOS、Windows、iOS 与 Android（iOS / Android 端正在研发中，即将推出）。", "");
  lines.push(`- [所有版本](${downloads.allUrl})`);
  lines.push(`- [SHA256SUMS](${downloads.checksumUrl})`);
  lines.push(`- macOS：${downloads.macosRequirements}。文件：\`${downloads.macosFile}\``);
  lines.push(`- Windows：${downloads.windowsRequirements}。文件：\`${downloads.windowsFile}\``);
  lines.push("");
  lines.push("macOS 首次安装：", "");
  downloads.macosSteps.forEach((step, index) => lines.push(`${index + 1}. ${step}`));
  lines.push("");
  lines.push("## 最近更新", "");
  updates.forEach((item) => {
    lines.push(`### v${item.version} · ${item.title}`, "", item.date, "", item.summary, "");
    if (item.highlights?.length) {
      item.highlights.forEach((highlight) => lines.push(`- ${highlight}`));
      lines.push("");
    }
  });
  lines.push("## 常见问题", "");
  faqs.forEach((item) => lines.push(`### ${item.q}`, "", item.a, ""));
  lines.push("## 链接", "");
  lines.push(`- [官网](${site.url})`);
  lines.push(`- [GitHub 组织](${site.org})`);
  lines.push(`- [官网仓库](${site.repo})`);
  lines.push(`- [llms.txt](${site.url}llms.txt)`);
  lines.push(`- [首页 Markdown](${site.url}index.md)`);
  lines.push(`- [更新记录 Markdown](${site.url}updates.md)`);
  lines.push(`- [音源与插件查找安装指南](${site.sourceGuideUrl})`);
  lines.push("");
  lines.push(
    "> 开源计划中：应用源代码计划后续开放；公开仓库目前包含官网、下载产物和说明文档。Aurocue 不托管音频，第三方音源、榜单、歌词和电台数据归各自权利人所有。",
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
