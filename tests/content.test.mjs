import test from "node:test";import assert from "node:assert/strict";import{readFile}from"node:fs/promises";
const page=await readFile(new URL("../app/page.tsx",import.meta.url),"utf8");const css=await readFile(new URL("../app/globals.css",import.meta.url),"utf8");
test("contains all 14 resume experience bullets",()=>{const x=page.slice(page.indexOf("const experience="),page.indexOf("const projects="));assert.equal((x.match(/^\s*"/gm)||[]).length,14)});
test("contains 16 supplied unique projects",()=>{const x=page.slice(page.indexOf("const projects="),page.indexOf("const filters="));assert.equal((x.match(/^\s*\["/gm)||[]).length,16);for(const n of["Pitch Perfect","oxide-hv","TradeSentinel","AskMyStore","Experimental Operating System"])assert.match(x,new RegExp(n,"i"))});
test("honors portfolio constraints",()=>{assert.doesNotMatch(page,/linkedin|<footer/i);assert.match(css,/prefers-reduced-motion/);assert.match(page,/aria-label/)});
test("includes paper and live destinations",()=>{for(const u of["ieeexplore.ieee.org/document/10094480","tradesentinel.vercel.app","ask-my-store.vercel.app","oxide-hv.vercel.app"])assert.ok(page.includes(u),u)});
