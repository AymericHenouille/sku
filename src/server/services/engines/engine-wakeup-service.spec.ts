import '@angular/compiler';
import { afterEach, expect, it, vi } from 'vitest';
import { EngineWakeupService } from './engine-wakeup-service';
import { EngineWakeupServiceOptions } from './engine-wakeup-service-options';
import { ServerEngineLoaderService } from './server-engine-loader-service';
import { ServerEngineStatusService } from './server-engine-status-service';
import { ServerEngineStatusServiceOptions } from './server-engine-status-service-options';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('repeats autostart after success and after an error without HTTP requests', async () => {
  vi.useFakeTimers();
  vi.spyOn(console, 'info').mockImplementation(() => {});
  const logError = vi.spyOn(console, 'error').mockImplementation(() => {});
  const loader = new ServerEngineLoaderService([]);
  const load = vi.spyOn(loader, 'getAutostartedEngines')
    .mockResolvedValueOnce([])
    .mockRejectedValueOnce(new Error('Loading failed'))
    .mockResolvedValue([]);
  const service = new EngineWakeupService(
    EngineWakeupServiceOptions.parse({ autoStartInterval: 1 }),
    new ServerEngineStatusService(ServerEngineStatusServiceOptions.parse({})),
    loader,
  );

  await service.autoStart();
  expect(load).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1000);
  expect(load).toHaveBeenCalledTimes(2);
  expect(logError).toHaveBeenCalledWith('Engine autostart failed:', expect.any(Error));
  await vi.advanceTimersByTimeAsync(1000);
  expect(load).toHaveBeenCalledTimes(3);
  expect(vi.getTimerCount()).toBe(1);
});
