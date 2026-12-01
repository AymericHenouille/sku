import zod from 'zod';

export const EngineWakeupServiceOptions = zod.object({
  tryNumbers: zod.number().int().positive().default(5),
  autoStartInterval: zod.number().int().positive().default(300),
});

export type EngineWakeupServiceOptions = zod.infer<typeof EngineWakeupServiceOptions>;

