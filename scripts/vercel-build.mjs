import { mkdirSync, writeFileSync, readdirSync } from "node:fs";
import { build } from "vite";
import assert from "node:assert/strict";
const env = process.env;
if (
  env.VERCEL !== "1" ||
  env.VERCEL_ENV !== "preview" ||
  env.SAFE_KIDS_EDITION !== "private-preview" ||
  !/^[a-f0-9]{64}$/.test(env.PREVIEW_KEY_SHA256 || "")
) {
  throw Error(
    "BLOCKED · Chỉ tạo bản xem thử riêng tư có khóa trên Vercel Preview.",
  );
}
await build({configLoader:"native", mode: "private-preview", build: { outDir: "private-web" } });

import {cpSync,copyFileSync,readFileSync} from "node:fs"
const root=".vercel/output",fn=root+"/functions/api/preview.func"
const cfg=JSON.parse(readFileSync("vercel.json","utf8"))
const headers=Object.fromEntries(cfg.headers[0].headers.map(({key,value})=>[key,value]))
mkdirSync(fn+"/api",{recursive:true})
mkdirSync(root+"/static",{recursive:true})
assert.deepEqual(readdirSync(root+"/static"),[],"Preview must not expose static files")
copyFileSync("api/preview.js",fn+"/api/preview.js")
copyFileSync("analytics-server.js",fn+"/analytics-server.js")
cpSync("private-web",fn+"/private-web",{recursive:true})
writeFileSync(fn+"/package.json",JSON.stringify({type:"module"}))
writeFileSync(fn+"/.vc-config.json",JSON.stringify({runtime:"nodejs24.x",handler:"index.mjs",launcherType:"Nodejs"}))
copyFileSync("scripts/preview-entry.mjs",fn+"/index.mjs")
writeFileSync(root+"/config.json",JSON.stringify({version:3,routes:[
 {src:"^/(.*)$",headers,continue:true},
 {src:"^/(.*)$",dest:"/api/preview?path=$1"}
]}))
