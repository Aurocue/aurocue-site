import type { APIRoute } from "astro";
import { site, updates, downloads } from "../data/site";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push("# Aurocue 更新记录", "");
  lines.push("> 完整文档索引请参见 [llms.txt](https://aurocue.github.io/aurocue-site/llms.txt)", "");
  updates.forEach((item) => {
    lines.push(`## v${item.version} · ${item.title}`, "");
    lines.push(`${item.date}`, "", item.summary, "");
    if (item.highlights?.length) {
      item.highlights.forEach((highlight) => lines.push(`- ${highlight}`));
      lines.push("");
    }
    lines.push(`截图：${site.url}screenshots/${item.image}`, "");
  });
  lines.push("## 下载", "");
  lines.push(`- [所有版本](${downloads.allUrl})`);
  lines.push(`- [SHA256SUMS](${downloads.checksumUrl})`);
  lines.push("");
  lines.push(`[返回官网](${site.url})`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
