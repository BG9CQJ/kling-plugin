import fs from "fs";
import path from "path";

export async function kling_download(args: { url: string; outputPath: string }) {
  const fileName = path.basename(args.outputPath);
  const fullPath = path.resolve(args.outputPath);
  const res = await fetch(args.url);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(fullPath, buf);
  return { ok: true, fileName, path: fullPath };
}