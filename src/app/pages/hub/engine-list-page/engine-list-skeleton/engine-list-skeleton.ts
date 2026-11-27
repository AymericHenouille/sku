import { Component } from '@angular/core';

@Component({
  selector: 'app-engine-list-skeleton',
  templateUrl: './engine-list-skeleton.html',
})
export class EngineListSkeleton {
  private static readonly NUMBER_OF_CARDS = 10;
  protected readonly cards = Array(EngineListSkeleton.NUMBER_OF_CARDS).map((_, index) => index);
}
