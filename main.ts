import fs from "node:fs";
const [name] = fs.readdirSync("/input");
const text = fs.readFileSync("/input/" + name, "utf8");
const out = text.replace(/[^\n][^\n]/gu, ([a, b]) => b + a);
fs.writeFileSync("/output/" + name.replace(".in", ".out"), out);
