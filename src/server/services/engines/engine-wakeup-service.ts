import { wake } from 'wol';
import { Engine, EngineStatus } from '../../../app/features/engines/engine';
import { EngineWakeupServiceOptions } from './engine-wakeup-service-options';
import { ServerEngineStatusService } from './server-engine-status-service';
import { ServerEngineLoaderService } from './server-engine-loader-service';

export class EngineWakeupService {
  public constructor(
    private readonly engineWakeupServiceOptions: EngineWakeupServiceOptions,
    private readonly serverEngineStatusService: ServerEngineStatusService,
    private readonly serverEngineLoaderService: ServerEngineLoaderService,
  ) { }

  public async wakeupEngine(engine: Engine): Promise<boolean> {
    for (let index = 0 ; index < this.engineWakeupServiceOptions.tryNumbers ; index++) {
      const result = await this.tryWakeupEngine(engine);
      if (!result) continue;
      const status = await this.serverEngineStatusService.getEngineStatus(engine);
      if (status === 'started') return true;
    }
    return false;
  }

  private tryWakeupEngine(engine: Engine): Promise<boolean> {
    return wake(engine.mac, {
      address: engine.broadcast,
      port: engine.port,
    }, (error, result) => {
      if (error) console.error(error);
      console.info(`WoL packet send to : ${engine.name} -> ${result}`);
    });
  }

  public async autoStart(): Promise<void> {
    try {
      const engines = await this.serverEngineLoaderService.getAutostartedEngines();
      const enginesStatus = await Promise.all(engines.map(async (engine) => {
        const status = await this.serverEngineStatusService.getEngineStatus(engine);
        if (status === 'stopped') return this.wakeupEngine(engine);
        return true;
      }));

      const nameLength = engines.map((engine) => engine.name.length).reduce((previous, current) => {
        if (current > previous) return current;
        return previous;
      }, 0) + 4;

      const lines = [];
      for (let index = 0 ; index < engines.length ; index++) {
        const engine = engines[index];
        const status = EngineStatus.parse(enginesStatus[index]);
        lines.push(`[${engine.name}] `.padEnd(nameLength, ' ') + `: ${status}`);
      }

      const linesLength = lines.map((line) => line.length).reduce((previous, current) => {
        if (current > previous) return current;
        return previous;
      }, 0);

      console.info(' Auto -'.padStart(linesLength, '-'));
      lines.forEach((line) => console.info(line));
      const date = new Date();
      const hours = date.getHours();
      const minutes = date.getMinutes();

      console.info(`- (${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}) `.padEnd(linesLength, '-'));
      console.log('\n');

    } catch (error) {
      console.error('Engine autostart failed:', error);
    } finally {
      const interval = this.engineWakeupServiceOptions.autoStartInterval * 1000;
      setTimeout(() => void this.autoStart(), interval);
    }
  }
}
