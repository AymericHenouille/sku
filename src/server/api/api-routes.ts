
import { Router } from 'express';

import healthRoutes from './health/health-routes';
import enginesRoutes from './engines/engines-routes';
import { ServerEngineService } from '../services';

export default function apiRoutes(serverEngineService: ServerEngineService): Router {
  return Router()
    .use('/health', healthRoutes())
    .use('/engines', enginesRoutes(serverEngineService));
}
