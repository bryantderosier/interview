import { buildApp } from './app.js';

const app = await buildApp();
const port = Number(process.env.PORT ?? 3000);

try {
  await app.listen({ host: '0.0.0.0', port });
  app.log.info(`Backend transfer limit test API listening on port ${port}`);
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
