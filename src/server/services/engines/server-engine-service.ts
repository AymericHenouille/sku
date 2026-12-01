import { Engine, EngineStatus, EngineStatusResponse  } from '../../../app/features/engines';
import { EngineWakeupService } from './engine-wakeup-service';
import { ServerEngineLoaderService } from './server-engine-loader-service';
import { ServerEngineStatusService } from './server-engine-status-service';

export class ServerEngineService {
  private _engines!: Engine[];

  public constructor(
    private readonly serverEngineLoaderService: ServerEngineLoaderService,
    private readonly serverEngineStatusService: ServerEngineStatusService,
    private readonly engineWakeupService: EngineWakeupService,
  ) { }

  public async getAllEngines(): Promise<Engine[]> {
    return this._engines ??= await this.serverEngineLoaderService.loadAllEngineMetadatas();
  }

  public async getEnginesByNames(query: string): Promise<Engine[]> {
    const regex = new RegExp(query, 'ig');
    const engines = await this.getAllEngines();
    return engines.filter((engine) => {
      const { name } = engine;
      return regex.test(name);
    });
  }

  public async getEngineById(engineId: Engine['id']): Promise<Engine | undefined> {
    const engines = await this.getAllEngines();
    return engines.find(({ id }) => engineId === id);
  }

  public async wakeupEngineById(engineId: Engine['id']): Promise<EngineStatusResponse | undefined> {
    const engine = await this.getEngineById(engineId);
    if (engine === undefined) return undefined;
    const isOnline = await this.engineWakeupService.wakeupEngine(engine);
    const status = EngineStatus.parse(isOnline);
    return EngineStatusResponse.parse(status);
  }

  public async getEngineStatus(engineId: Engine['id']): Promise<EngineStatusResponse | undefined> {
    const engine = await this.getEngineById(engineId);
    if (engine === undefined) return undefined;
    const status = await this.serverEngineStatusService.getEngineStatus(engine);
    return EngineStatusResponse.parse(status);
  }
}

