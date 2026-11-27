import { Component, inject, signal, viewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EngineService } from '../../../features/engines';
import { EngineListSkeleton } from './engine-list-skeleton/engine-list-skeleton';
import { EngineCard } from '../engine-card/engine-card';

@Component({
  selector: 'app-engine-list-page',
  imports: [
    FormsModule,
    EngineListSkeleton,
    EngineCard,
  ],
  templateUrl: './engine-list-page.html',
})
export class EngineListPage {
  private readonly engineService = inject(EngineService);

  private readonly cards = viewChildren(EngineCard);

  protected readonly search = signal('');
  protected readonly enginesResource = this.engineService.getEnginesResource(this.search);

  public refreshAll(): boolean {
    const cards = this.cards();
    return cards.every((card) => card.refreshStatus());
  }
}
