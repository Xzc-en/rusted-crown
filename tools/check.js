#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const files = ["server.js", ...fs.readdirSync(path.join(root, "game", "js"))
  .filter((f) => f.endsWith(".js"))
  .sort()
  .map((f) => path.join("game", "js", f))];

for (const rel of files) {
  execFileSync(process.execPath, ["--check", path.join(root, rel)], { stdio: "inherit" });
}
console.log(`语法检查通过：${files.length} 个 JS 文件`);
