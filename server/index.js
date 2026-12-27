import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { createStore } from './db.js';

const dev = process.argv.includes('--dev');
const port = Number(process.env.PORT) || 5000;
const root = fileURLToPath(new URL('..', import.meta.url));

const store = await createStore(process.env.DATABASE_URL, { production: !dev });
const app = createApp(store);

if (dev) {
  const { createServer } = await import('vite');
  const vite = await createServer({
    root,
    server: { middlewareMode: true, allowedHosts: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(`${root}dist`));
}

app.listen(port, '0.0.0.0', () => console.log(`Running on http://localhost:${port}`));
