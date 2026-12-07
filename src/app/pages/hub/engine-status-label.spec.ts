import { EngineStatus } from '../../features/engines';
import { EngineStatusLabel } from './engine-status-label';

describe('EngineStatusLabel', () => {
  let engineStatusLabel: EngineStatusLabel;

  beforeEach(() => {
    engineStatusLabel = new EngineStatusLabel();
  });

  describe('parse engine status', () => {
    it('should return "Online" when the status is "started"', () => {
      const result = engineStatusLabel.transform('started');
      expect(result).toBe('Online');
    });

    it('should return "Offline" when the status is "stopped"', () => {
      const result = engineStatusLabel.transform('stopped');
      expect(result).toBe('Offline');
    });

    it('should return "Online" when the status is true', () => {
      const status: EngineStatus = true as unknown as EngineStatus;
      const result = engineStatusLabel.transform(status);
      expect(result).toBe('Online');
    });

    it('should return "Offline" when the status is false', () => {
      const status: EngineStatus = false as unknown as EngineStatus;
      const result = engineStatusLabel.transform(status);
      expect(result).toBe('Offline');
    });
  });

  describe('parse other values', () => {
    it('should return "Unknown" when the status is undefined', () => {
      const result = engineStatusLabel.transform(undefined);
      expect(result).toBe('Unknown');
    });

    for (const value of [1, 42, NaN, 'any value', { object: false }]) {
      it(`should return "${value.toString()}" when the status is ${value}`, () => {
        const status: EngineStatus = value as unknown as EngineStatus;
        const result = engineStatusLabel.transform(status);
        expect(result).toEqual(status.toString());
      });
    }
  });
});
