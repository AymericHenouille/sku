import { httpResource } from '@angular/common/http';
import { ResourceRef, Service, Signal } from '@angular/core';
import { Engine, EngineStatus, EngineStatusResponse } from './engine';

@Service()
export class EngineService {
  private static readonly ENGINE_API = '/api/engines';

  public getEnginesResource(query: Signal<string>): ResourceRef<Engine[]> {
    return httpResource(() => ({
      url: EngineService.ENGINE_API,
      params: {
        query: query(),
      },
    }), {
      defaultValue: [],
      parse: Engine.array().parse,
    });
  }

  public getEngineByIdResource(engineId: Signal<Engine['id']>): ResourceRef<Engine | undefined> {
    return httpResource(() => `${EngineService.ENGINE_API}/${engineId()}`, {
      parse: (value) => {
        if (value) return Engine.parse(value);
        return undefined;
      },
    });
  }

  public getEngineStatusByIdResource(engineId: Signal<Engine['id']>): ResourceRef<EngineStatus | undefined> {
    return httpResource(() => `${EngineService.ENGINE_API}/${engineId()}/status`, {
      parse: (value) => {
        if (value === undefined || value === null) return undefined;
        const response = EngineStatusResponse.parse(value);
        return EngineStatus.parse(response.status);
      },
    });
  }
}
