import { inject } from '@angular/core';
import { signalStore, withState } from '@ngrx/signals';
import { ENGINE_STATE_TOKEN } from './engine-token';

export const EngineStore = signalStore(
  { providedIn: 'root' },
  withState(() => inject(ENGINE_STATE_TOKEN)),
);
