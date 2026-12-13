import { copyFile, mkdir, writeFile } from "node:fs/promises";

await mkdir("dist/.well-known", { recursive: true });
await copyFile("dist/llms.txt", "dist/.well-known/llms.txt");
await writeFile("dist/.nojekyll", "");
console.log("postbuild: copied /.well-known/llms.txt and wrote .nojekyll");
