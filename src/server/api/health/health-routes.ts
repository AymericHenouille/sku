import { Router } from 'express';

export default function healthRoutes(): Router {
  const router = Router();

  router.get('/', (_, response) => {
    response.sendStatus(200);
  });

  return router;
}
