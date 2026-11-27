import { Component, input } from '@angular/core';

@Component({
  selector: 'app-engine-page',
  templateUrl: './engine-page.html',
})
export class EnginePage {
  public readonly engineId = input.required<number>();
}
