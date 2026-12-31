import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __chiHrPool?: Pool;
};

function getPool() {
  if (globalForDb.__chiHrPool) return globalForDb.__chiHrPool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is required");

  // Giới hạn thời gian chờ để trang chuyển sang dữ liệu mẫu thay vì treo khi DB không phản hồi.
  const pool = new Pool({ connectionString, connectionTimeoutMillis: 5000 });
  // Không có listener này thì một kết nối rảnh bị ngắt sẽ làm sập tiến trình Node.
  pool.on("error", (error) => console.error("Lỗi kết nối PostgreSQL:", error));
  globalForDb.__chiHrPool = pool;
  return pool;
}

let instance: NodePgDatabase | undefined;

/** Chỉ kết nối khi có truy vấn đầu tiên, nhờ vậy build và các trang tĩnh không cần DB. */
export const db = new Proxy({} as NodePgDatabase, {
  get(_target, prop) {
    instance ??= drizzle(getPool());
    const value = Reflect.get(instance, prop, instance);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});
