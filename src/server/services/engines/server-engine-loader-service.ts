import { Engine, Engines } from '../../../app/features/engines';
import { EngineLoaderOptions } from './engine-loader-options';

export class ServerEngineLoaderService {
  public constructor(
    private readonly engineLoaderOptions: EngineLoaderOptions,
  ) { }

  public async loadAllEngineMetadatas(): Promise<Engine[]> {
    const schema = this.engineLoaderOptions.enginesSchema;
    const engines = JSON.parse(schema);
    return Engines
      .default(() => [])
      .parseAsync(engines);
  }
}
