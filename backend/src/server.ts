import "dotenv/config";
import app from "./app";
import { env } from "./config/env";
import { prisma } from "./config/prisma";
import { redis } from "./config/redis";

const server = app.listen(env.PORT, () => {
  console.log(
    `[Server] DEYAR API running on port ${env.PORT} (${env.NODE_ENV})`,
  );
});

async function shutdown(signal: string) {
  console.log(`[Server] Received ${signal}, shutting down gracefully...`);
  server.close(async () => {
    await prisma.$disconnect();
    redis.disconnect();
    console.log("[Server] Shutdown complete");
    process.exit(0);
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

export default server;
