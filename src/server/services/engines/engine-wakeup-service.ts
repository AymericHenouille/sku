import { Engine } from '../../../app/features/engines';
import { wake } from 'wol';

export class EngineWakeupService {
  public wakeupEngine(engine: Engine): Promise<boolean> {
    return wake(engine.mac, {
      address: engine.broadcast,
      port: engine.port,
    }, (error, result) => {
      if (error) console.error(error);
      console.info(`WoL packet send to : ${engine.name} -> ${result}`);
    });
  }
}
