import { mkdirSync, writeFileSync, readdirSync } from "node:fs";
import { build } from "vite";
import assert from "node:assert/strict";
const env = process.env;
const locked =
  env.VERCEL !== "1" ||
  env.VERCEL_ENV !== "preview" ||
  env.SAFE_KIDS_EDITION !== "private-preview" ||
  !/^[a-f0-9]{64}$/.test(env.PREVIEW_KEY_SHA256 || "");
if (!locked)
  await build({
    configLoader: "native",
    mode: "private-preview",
    build: { outDir: "private-web" },
  });

import {
  existsSync,
  rmSync,
  cpSync,
  copyFileSync,
  readFileSync,
} from "node:fs";
const root = ".vercel/output",
  fn = root + "/functions/api/preview.func";
const cfg = JSON.parse(readFileSync("vercel.json", "utf8"));
const headers = Object.fromEntries(
  cfg.headers[0].headers.map(({ key, value }) => [key, value]),
);
if (existsSync(fn)) rmSync(fn, { recursive: true, force: true });
mkdirSync(fn + "/api", { recursive: true });
mkdirSync(root + "/static", { recursive: true });
assert.deepEqual(
  readdirSync(root + "/static"),
  [],
  "Preview must not expose static files",
);
if (locked) {
  const missing = [
    env.VERCEL !== "1" && "VERCEL",
    env.VERCEL_ENV !== "preview" && "VERCEL_ENV (cần Preview)",
    env.SAFE_KIDS_EDITION !== "private-preview" && "SAFE_KIDS_EDITION",
    !/^[a-f0-9]{64}$/.test(env.PREVIEW_KEY_SHA256 || "") &&
      "PREVIEW_KEY_SHA256",
  ].filter(Boolean);
  console.warn(
    "SAFE KIDS AI: chỉ tạo trang khóa. Kiểm tra " + missing.join(", "),
  );
  writeFileSync(
    fn + "/index.mjs",
    `export default function locked(req,res){
    res.statusCode=403;
    res.setHeader("Content-Type","text/plain; charset=utf-8");
    res.setHeader("Cache-Control","no-store");
    res.end("SAFE KIDS AI đang khóa. Quản trị viên cần tạo bản Preview, kiểm tra SAFE_KIDS_EDITION và PREVIEW_KEY_SHA256 rồi triển khai lại.");
  }`,
  );
} else {
  copyFileSync("api/preview.js", fn + "/api/preview.js");
  copyFileSync("analytics-server.js", fn + "/analytics-server.js");
  cpSync("private-web", fn + "/private-web", { recursive: true });
  copyFileSync("scripts/preview-entry.mjs", fn + "/index.mjs");
}
writeFileSync(fn + "/package.json", JSON.stringify({ type: "module" }));
writeFileSync(
  fn + "/.vc-config.json",
  JSON.stringify({
    runtime: "nodejs24.x",
    handler: "index.mjs",
    launcherType: "Nodejs",
  }),
);

writeFileSync(
  root + "/config.json",
  JSON.stringify({
    version: 3,
    routes: [
      { src: "^/(.*)$", headers, continue: true },
      { src: "^/(.*)$", dest: "/api/preview?path=$1" },
    ],
  }),
);
