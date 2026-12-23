import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const rootDir = resolve(import.meta.dirname, "..");
const envLocalPath = resolve(rootDir, ".env.local");

if (!process.env.DATABASE_URL && existsSync(envLocalPath)) {
  process.loadEnvFile(envLocalPath);
}

if (!process.env.DATABASE_URL) {
  console.error("[db:migrate] DATABASE_URL is not set. Run `pnpm setup:local` first.");
  process.exit(1);
}

const pnpmBin = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const result = spawnSync(pnpmBin, ["--filter", "@stepfield/db", "db:migrate"], {
  cwd: rootDir,
  env: process.env,
  stdio: "inherit",
  shell: process.platform === "win32",
});

process.exit(result.status ?? 1);
