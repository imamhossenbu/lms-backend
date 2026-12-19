import "dotenv/config";
import type { IncomingMessage, ServerResponse } from "http";
import { createApp } from "./app.setup";

/**
 * Vercel entry (api/index.js). The Nest app is built once per warm instance and reused, so only a cold
 * start pays the boot cost. Scheduled jobs (@Cron) do not run here: a serverless function only lives
 * while it answers a request.
 */
type Handler = (req: IncomingMessage, res: ServerResponse) => void;
let server: Promise<Handler> | undefined;

async function boot(): Promise<Handler> {
  const { app } = await createApp();
  await app.init();
  return app.getHttpAdapter().getInstance() as Handler;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  server ??= boot().catch((err) => {
    server = undefined; // let the next request try again instead of caching a failed boot
    throw err;
  });
  (await server)(req, res);
}
