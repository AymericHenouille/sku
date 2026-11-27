import { createNodeRequestHandler, isMainModule } from '@angular/ssr/node';
import express from 'express';

import { config } from 'dotenv';
import { join } from 'node:path';

import createServer from './server/server';

config({ quiet: true });

const browserDistFolder = join(import.meta.dirname, '../browser');

const application = express();
const server = createServer(application, browserDistFolder);

if (isMainModule(import.meta.url) ?? process.env['pm_id']) {
  const port = process.env['PORT'] ?? 4000;
  server.listen(port, () => {
    console.info(`Node Express server listening on http://localhost:${port}`);
  });
}

export const reqHandler = createNodeRequestHandler(application);
