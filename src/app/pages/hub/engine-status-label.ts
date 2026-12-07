import { Pipe, PipeTransform } from '@angular/core';
import { EngineStatus } from '../../features/engines';

/**
 * Pipe used to parse an {@link EngineStatus} object to readable string.
 */
@Pipe({
  name: 'appEngineStatusLabel',
  pure: true,
})
export class EngineStatusLabel implements PipeTransform {
  /**
   * Parse the input value to a readable string.
   *
   * @example
   * ```typescript
   * engineStatus.transfrom('started') // 'Online'
   * engineStatus.transfrom('stopped') // 'Offline'
   * engineStatus.transfrom(undefined) // 'Unknown'
   * engineStatus.transfrom(true) // 'Online'
   * engineStatus.transfrom(false) // 'Offline'
   * engineStatus.transfrom(42) // '42'
   * ```
   *
   * @param {EngineStatus | undefined} value - The EngineStatus to parse.
   * @returns {string} The readable string.
   */
  public transform(value: EngineStatus | undefined): string {
    const { data } = EngineStatus.safeParse(value);
    switch (data) {
    case 'started': return 'Online';
    case 'stopped': return 'Offline';
    default: return value?.toString() ?? 'Unknown';
    }
  }
}
