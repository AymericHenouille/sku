import ping from 'ping';
import { Engine, EngineStatus } from '../../../app/features/engines';
import type { ServerEngineStatusServiceOptions } from './server-engine-status-service-options';

export class ServerEngineStatusService {
  public constructor(
    private readonly serverEngineStatusServiceOptions: ServerEngineStatusServiceOptions,
  ) { }

  public async getEngineStatus(engine: Engine): Promise<EngineStatus> {
    for (let index = 0 ; index < this.serverEngineStatusServiceOptions.tryNumbers ; index++) {
      const response = await ping.promise.probe(engine.address, {
        deadline: 10,
        timeout: this.serverEngineStatusServiceOptions.timeout,
      });
      if (response.alive)
        return EngineStatus.parse(true);
    }
    return EngineStatus.parse(false);
  }
}
