import { AngularNodeAppEngine, writeResponseToNodeResponse } from '@angular/ssr/node';
import type { Request, Response, NextFunction } from 'express';

export function angularEngine(angularApp: AngularNodeAppEngine) {
  return async (request: Request, response: Response, next: NextFunction) => {
    try {
      const angularResponse = await angularApp.handle(request);
      if (angularResponse !== null) writeResponseToNodeResponse(angularResponse, response);
      else next();
    } catch(error) {
      next(error);
    }
  }
}
