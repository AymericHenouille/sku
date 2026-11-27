import { AngularNodeAppEngine } from '@angular/ssr/node';
import express, { type Express } from 'express';
import type { IncomingMessage, Server, ServerResponse } from 'http';
import { createServer as createNodeHttpServer } from 'node:http';

import { createServerEngineService } from './services';
import { angularEngine, angularStatic } from './middleware';

import apiRoutes from './api/api-routes';

export default function createServer(application: Express, browserDistFolder: string): Server<typeof IncomingMessage, typeof ServerResponse> {
  const angularApp = new AngularNodeAppEngine();

  const schema = process.env['ENGINES_SCHEMA'];
  const serverEngineService = createServerEngineService(schema);

  application.use(express.json());

  application.use('/api', apiRoutes(serverEngineService));

  application.use(angularStatic(browserDistFolder));
  application.use(angularEngine(angularApp));

  return createNodeHttpServer(application);
}
