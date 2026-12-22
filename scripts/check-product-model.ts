// Keeps docs/product/systems/app/system.md true: each `path` (`name`) anchor must resolve in the code, each live rule in
// docs/product/logic must be on the page, and the page must not cite a rule that no logic document defines.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const MODEL = "docs/product/systems/app/system.md";
const LOGIC = "docs/product/logic";
const RULE = /\bSE-[A-Z]+-\d{3}\b/g;

const read = (file: string) => fs.readFileSync(path.join(ROOT, file), "utf8");
const page = read(MODEL);
const errors: string[] = [];

const defined = new Set<string>();
const live = new Set<string>();
for (const file of fs.readdirSync(path.join(ROOT, LOGIC))) {
  if (!file.endsWith(".md")) continue;
  for (const line of read(`${LOGIC}/${file}`).split("\n")) {
    const id = /^\|\s*(SE-[A-Z]+-\d{3})\s*\|/.exec(line)?.[1];
    if (!id) continue;
    defined.add(id);
    if (/\|\s*live\s*\|/.test(line)) live.add(id);
  }
}
const cited = new Set(page.match(RULE) ?? []);
for (const id of live)
  if (!cited.has(id)) errors.push(`live rule not on the page: ${id}`);
for (const id of cited)
  if (!defined.has(id)) errors.push(`rule not defined in ${LOGIC}: ${id}`);

const anchors = [...page.matchAll(/`([\w./-]+\.(?:rs|tsx?))` \(`([^`]+)`\)/g)];
for (const [, file, name] of anchors) {
  if (!fs.existsSync(path.join(ROOT, file))) {
    errors.push(`file is gone: ${file}`);
    continue;
  }
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!new RegExp(`(?<![\\w-])${escaped}(?![\\w-])`).test(read(file)))
    errors.push(`name is gone: ${name} in ${file}`);
}
// An empty match means the page or a logic table changed shape, not that all is well.
if (live.size === 0 || anchors.length === 0)
  errors.push("found no live rules or no code anchors to check");

for (const error of errors) console.error(`product model: ${error}`);
if (errors.length > 0) process.exit(1);
console.log(
  `product model: ${live.size} live rules and ${anchors.length} code anchors OK`,
);
