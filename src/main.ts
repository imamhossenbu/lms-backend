import "dotenv/config";
import { createApp } from "./app.setup";

async function bootstrap() {
  const { app, swaggerEnabled } = await createApp();
  app.enableShutdownHooks();

  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`🚀 Application is running on port ${port}`);
  if (swaggerEnabled) console.log(`📑 Swagger Docs available at http://localhost:${port}/api/docs`);
}
bootstrap();
