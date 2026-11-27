import zod from 'zod';
import { Engine } from './engine';

export const EngineState = zod.object({
  engines: Engine.array().default([]),
});

export type EngineState = zod.infer<typeof EngineState>;


export function fromJson(json: string): EngineState {
  const parsedJson = JSON.parse(json);
  return EngineState.parse(parsedJson);
}
