import { Router } from 'express';
import type { ServerEngineService } from '../../services';

export default function enginesRoutes(
  serverEngineService: ServerEngineService,
): Router {
  const router = Router();

  router.get('/', async (request, response) => {
    const query = request.query['query']?.toString() ?? '';
    try {
      const engines = query === ''
        ? await serverEngineService.getAllEngines()
        : await serverEngineService.getEnginesByNames(query);
      response.status(200).send(engines);
    } catch (error) {
      response.status(500).send(error);
    }
  });

  router.get('/:engineId', async (request, response) => {
    const engineId = Number(request.params.engineId.toString());
    if (isNaN(engineId)) {
      response.sendStatus(400);
      return;
    }

    const engine = await serverEngineService.getEngineById(engineId);
    if (engine === undefined) {
      response.sendStatus(404);
      return;
    }

    response.status(200).send(engine);
  });

  router.get('/:engineId/status', async (request, response) => {
    const engineId = Number(request.params.engineId.toString());
    if (isNaN(engineId)) {
      response.sendStatus(400);
      return;
    }

    const status = await serverEngineService.getEngineStatus(engineId);
    if (status === undefined) {
      response.sendStatus(404);
      return;
    }

    response.status(200).send(status);
  });

  router.post('/:engineId/wakeup', async (request, response) => {
    const engineId = Number(request.params.engineId.toString());
    if (isNaN(engineId)) {
      response.sendStatus(400);
      return;
    }

    const status = await serverEngineService.wakeupEngineById(engineId);
    if (status === undefined) {
      response.sendStatus(404);
      return;
    }

    response.status(200).send(status);
  });

  return router;
}
