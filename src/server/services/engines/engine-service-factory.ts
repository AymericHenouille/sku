import { EngineLoaderOptions } from './engine-loader-options';
import { EngineWakeupService } from './engine-wakeup-service';
import { ServerEngineLoaderService } from './server-engine-loader-service';
import { ServerEngineService } from './server-engine-service';
import { ServerEngineStatusService } from './server-engine-status-service';

export function createServerEngineService(schema: string | undefined): ServerEngineService {
  const options = EngineLoaderOptions.parse({ enginesSchema: schema ?? '[]' });
  const loader = new ServerEngineLoaderService(options);
  const serverEngineStatusService = new ServerEngineStatusService();
  const engineWakeupService = new EngineWakeupService();
  return new ServerEngineService(loader, serverEngineStatusService, engineWakeupService);
}
