import zod from 'zod';
import { Engine } from '../../../app/features/engines';

const EnginesWithoutId = Engine.omit({ id: true }).array();
type EnginesWithoutId = zod.infer<typeof EnginesWithoutId>;

export const EngineLoaderServiceOptions = zod.preprocess(
  (engines: EnginesWithoutId) => {
    return engines.map((engine, index) => ({
      ...engine,
      id: index + 1,
    }));
  },
  Engine.array(),
);

export type EngineLoaderServiceOptions = zod.infer<typeof EngineLoaderServiceOptions>;
