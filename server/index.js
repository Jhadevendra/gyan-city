// Production server: `npm run build`, then `npm start`.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createApi } from './api.js';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY) app.set('trust proxy', 1);
app.use(createApi());
app.use(express.static(dist));
app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
const port = Number(process.env.PORT) || 4173;
app.listen(port, () => console.log(`  Website: http://localhost:${port}/`));
