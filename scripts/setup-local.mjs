import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const rootDir = resolve(import.meta.dirname, "..");
const examplePath = resolve(rootDir, ".env.local.example");
const targetPath = resolve(rootDir, ".env.local");

if (existsSync(targetPath)) {
  console.log("[setup:local] .env.local already exists — leaving untouched.");
  process.exit(0);
}

const template = readFileSync(examplePath, "utf8");
const authSecret = randomBytes(32).toString("base64");
const kek = randomBytes(32).toString("base64");

const rendered = template
  .replace("__GENERATE_SECRET__", authSecret)
  .replace("__GENERATE_KEK__", kek);

writeFileSync(targetPath, rendered, { encoding: "utf8", mode: 0o600 });
console.log("[setup:local] Created .env.local with fresh local BETTER_AUTH_SECRET and STEPFIELD_KEK_BASE64.");
console.log("[setup:local] Next: run `pnpm dev:infra`, then `pnpm db:migrate`, then `pnpm dev`.");
