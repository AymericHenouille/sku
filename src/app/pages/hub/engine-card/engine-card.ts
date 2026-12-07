import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Engine, EngineService, EngineStatus } from '../../../features/engines';
import { EngineStatusLabel } from '../engine-status-label';

@Component({
  selector: 'app-engine-card',
  imports: [
    RouterLink,
    EngineStatusLabel,
  ],
  templateUrl: './engine-card.html',
})
export class EngineCard {
  private readonly engineService = inject(EngineService)
  public readonly engine = input.required<Engine>();

  private readonly engineId = computed(() => {
    const engine = this.engine();
    return engine.id;
  });

  protected readonly engineStatusResource = this.engineService.getEngineStatusByIdResource(this.engineId);

  private readonly checkStatus = (targetStatus: EngineStatus) => {
    return () => {
      if (this.engineStatusResource.isLoading()) return false;
      const status = this.engineStatusResource.value();
      return status === targetStatus;
    };
  };

  protected readonly isOnline = computed(this.checkStatus('started'));
  protected readonly isOffline = computed(this.checkStatus('stopped'));

  public refreshStatus(): boolean {
    return this.engineStatusResource.reload();
  }
}
