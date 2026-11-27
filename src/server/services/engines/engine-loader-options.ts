import zod from 'zod';

export const EngineLoaderOptions = zod.object({
  enginesSchema: zod.string(),
});

export type EngineLoaderOptions = zod.infer<typeof EngineLoaderOptions>;
