import { SkuOptions } from '../../sku-options';
import { EngineLoaderServiceOptions } from './server-engine-loader-service-options';
import { EngineWakeupService } from './engine-wakeup-service';
import { EngineWakeupServiceOptions } from './engine-wakeup-service-options';
import { ServerEngineLoaderService } from './server-engine-loader-service';
import { ServerEngineService } from './server-engine-service';
import { ServerEngineStatusService } from './server-engine-status-service';
import { ServerEngineStatusServiceOptions } from './server-engine-status-service-options';

export function createServerEngineService(options: string | undefined): ServerEngineService {
  const jsonOptions = JSON.parse(options ?? '{}');
  const skuOptions = SkuOptions.parse(jsonOptions);

  const engineLoaderServiceOptions = EngineLoaderServiceOptions.parse(skuOptions.engines);
  const serverEngineLoaderService = new ServerEngineLoaderService(engineLoaderServiceOptions);

  const serverEngineStatusServiceOptions = ServerEngineStatusServiceOptions.parse(skuOptions.status);
  const serverEngineStatusService = new ServerEngineStatusService(serverEngineStatusServiceOptions);

  const engineWakeupServiceOptions = EngineWakeupServiceOptions.parse(skuOptions.wakeup);
  const engineWakeupService = new EngineWakeupService(engineWakeupServiceOptions, serverEngineStatusService, serverEngineLoaderService);

  engineWakeupService.autoStart();

  return new ServerEngineService(serverEngineLoaderService, serverEngineStatusService, engineWakeupService);
}
