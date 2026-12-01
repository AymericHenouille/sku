import zod from 'zod';

export const ServerEngineStatusServiceOptions = zod.object({
  tryNumbers: zod.number().int().positive().default(5),
  timeout: zod.number().int().positive().default(5),
});

export type ServerEngineStatusServiceOptions = zod.infer<typeof ServerEngineStatusServiceOptions>;

