import { Component, computed, HostListener, inject, input } from '@angular/core';
import { Engine, EngineService } from '../../../features/engines';
import { EngineStatusLabel } from '../engine-status';

@Component({
  selector: 'app-engine-card',
  imports: [EngineStatusLabel],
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

  protected readonly isOnline = computed(() => {
    if (this.engineStatusResource.isLoading()) return false;
    const status = this.engineStatusResource.value();
    return status === 'started';
  });

  protected readonly isOffline = computed(() => {
    if (this.engineStatusResource.isLoading()) return false;
    const status = this.engineStatusResource.value();
    return status === 'stopped';
  });

  @HostListener('click')
  public refreshStatus(): boolean {
    return this.engineStatusResource.reload();
  }
}
