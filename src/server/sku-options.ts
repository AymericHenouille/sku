import zod from 'zod';
import { ServerEngineStatusServiceOptions } from './services/engines/server-engine-status-service-options';
import { EngineWakeupServiceOptions } from './services/engines/engine-wakeup-service-options';
import { EngineLoaderServiceOptions } from './services';

export const SkuOptions = zod.object({
  engines: EngineLoaderServiceOptions,
  status: ServerEngineStatusServiceOptions,
  wakeup: EngineWakeupServiceOptions,
});

export type SkyOptions = zod.infer<typeof SkuOptions>;
