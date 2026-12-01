import zod from 'zod';

const EngineStatusSchema = zod.enum([
  'started',
  'stopped',
]);

export const EngineStatus = zod.preprocess(
  (value: boolean | zod.infer<typeof EngineStatusSchema>) => {
    if (value === true) return 'started';
    else if (value === false) return 'stopped';
    return value;
  },
  EngineStatusSchema,
);

const EngineStatusResponseSchema = zod.object({
  status: EngineStatus,
});

export const EngineStatusResponse = zod.preprocess(
  (status: EngineStatus | zod.infer<typeof EngineStatusResponseSchema>) => {
    if (typeof status === 'object' && Object.hasOwn(status, 'status'))
      return EngineStatusResponseSchema.parse({ status: status.status })
    return EngineStatusResponseSchema.parse({ status });
  },
  EngineStatusResponseSchema,
);

export const Engine = zod.object({
  id: zod.number(),
  name: zod.string(),
  address: zod.ipv4(),
  broadcast: zod.ipv4(),
  mac: zod.mac(),
  port: zod.number().int().nonnegative().max(65535).default(9),
  autoStart: zod.boolean().default(false),
});

export const Engines = Engine.partial({ id: true }).array().transform((engines) => {
  return engines.map((engine, index) => ({
    ...engine,
    id: engine.id ?? index + 1,
  }))
});

export type Engine = zod.infer<typeof Engine>;
export type EngineStatus = zod.infer<typeof EngineStatus>;
export type EngineStatusResponse = zod.infer<typeof EngineStatusResponse>;
