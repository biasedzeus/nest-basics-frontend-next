/**
 * Local Postgres for development without installing a database server:
 * PGlite (Postgres compiled to WebAssembly) served on localhost:5441 over the
 * normal Postgres protocol. Data lives in .pglite/.
 *
 *   pnpm db:local   # keep running in its own terminal
 *
 * Use any real Postgres 16+ (Neon, Supabase) for production.
 */
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const port = Number(process.env.PGLITE_PORT ?? 5441);
const db = await PGlite.create({ dataDir: ".pglite" });
const server = new PGLiteSocketServer({
  db,
  port,
  host: "127.0.0.1",
  maxConnections: 10,
});
await server.start();
console.log(
  `PGlite on postgresql://postgres:postgres@127.0.0.1:${port}/postgres`,
);

async function shutdown() {
  await server.stop();
  await db.close();
  process.exit(0);
}
process.on("SIGINT", () => void shutdown());
process.on("SIGTERM", () => void shutdown());
