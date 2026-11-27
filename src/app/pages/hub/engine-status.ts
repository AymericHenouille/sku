import { Pipe, PipeTransform } from '@angular/core';
import { EngineStatus } from '../../features/engines';

@Pipe({
  name: 'appEngineStatusLabel',
  pure: true,
})
export class EngineStatusLabel implements PipeTransform {
  public transform(value: EngineStatus | undefined): string {
    const { data } = EngineStatus.safeParse(value);
    switch (data) {
    case 'started': return 'Online';
    case 'stopped': return 'Offline';
    default: return value?.toString() ?? 'Unknown';
    }
  }
}
