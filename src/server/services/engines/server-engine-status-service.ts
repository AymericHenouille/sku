import ping from 'ping';
import { Engine, EngineStatus } from '../../../app/features/engines';

export class ServerEngineStatusService {
  public async getEngineStatus(engine: Engine): Promise<EngineStatus> {
    const response = await ping.promise.probe(engine.address, {
      deadline: 10,
      timeout: 5,
    });
    return EngineStatus.parse(response.alive);
  }
}
