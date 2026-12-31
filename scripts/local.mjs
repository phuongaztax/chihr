// Chạy web trên máy cá nhân kèm PostgreSQL riêng, không cần cài thêm gì. Dữ liệu nằm ở .data/pg.
import { spawn, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import EmbeddedPostgres from "embedded-postgres";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

const PORT = 5433;
const DB = "chihr";
const url = `postgresql://postgres:postgres@127.0.0.1:${PORT}/${DB}`;

if (!existsSync(".env")) {
  writeFileSync(
    ".env",
    `DATABASE_URL=${url}\nNEXT_PUBLIC_SITE_URL=https://chihr.vn\nADMIN_PASSWORD=${randomBytes(9).toString("base64url")}\nADMIN_SEED_TOKEN=\n`,
  );
  console.log("Đã tạo file .env, mật khẩu trang quản trị nằm ở dòng ADMIN_PASSWORD.");
}
dotenv.config({ quiet: true });
if (process.env.DATABASE_URL !== url) {
  console.error(`DATABASE_URL trong .env không phải cơ sở dữ liệu local (${url}).\nDùng "npm run dev" để chạy với cơ sở dữ liệu đó.`);
  process.exit(1);
}

const pg = new EmbeddedPostgres({
  databaseDir: path.join(root, ".data", "pg"),
  user: "postgres",
  password: "postgres",
  port: PORT,
  persistent: true,
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
  onLog: () => {},
});

const fresh = !existsSync(".data/pg/PG_VERSION");
if (fresh) await pg.initialise();
await pg.start();

const client = pg.getPgClient();
await client.connect();
const found = await client.query("select 1 from pg_database where datname = $1", [DB]);
await client.end();
if (!found.rowCount) await pg.createDatabase(DB);

const push = spawnSync(process.execPath, ["node_modules/drizzle-kit/bin.cjs", "push"], { stdio: "inherit" });
if (push.status !== 0) {
  await pg.stop();
  process.exit(1);
}

const next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-p", "3000"], { stdio: "inherit" });
const stop = () => next.kill();
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
next.on("exit", async (code) => {
  await pg.stop();
  process.exit(code ?? 0);
});
