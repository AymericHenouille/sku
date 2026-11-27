import { InjectionToken } from '@angular/core';
import { EngineState } from './engine-state';

export const ENGINE_STATE_TOKEN = new InjectionToken<EngineState>('ENGINE_STATE_TOKEN', {
  providedIn: 'root',
  factory: () => {
    return { engines: [] };
  },
});
