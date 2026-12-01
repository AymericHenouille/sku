import { Engine, Engines } from '../../../app/features/engines';
import type { EngineLoaderServiceOptions } from './server-engine-loader-service-options';

export class ServerEngineLoaderService {
  public constructor(
    private readonly engineLoaderOptions: EngineLoaderServiceOptions,
  ) { }

  public async loadAllEngineMetadatas(): Promise<Engine[]> {
    return Engines
      .default(() => [])
      .parseAsync(this.engineLoaderOptions);
  }

  public async getAutostartedEngines(): Promise<Engine[]> {
    const engines = await this.loadAllEngineMetadatas();
    return engines.filter((engine) => engine.autoStart);
  }
}
