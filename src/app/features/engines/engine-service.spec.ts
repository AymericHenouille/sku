import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EngineService } from './engine-service';
import { provideHttpClient } from '@angular/common/http';
import { ApplicationRef, signal } from '@angular/core';
import { Engine } from './engine';
import { firstValueFrom } from 'rxjs';

describe('EngineService', () => {
  let service: EngineService;
  let controller: HttpTestingController;
  let appRef: ApplicationRef;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(EngineService);
    controller = TestBed.inject(HttpTestingController);
    appRef = TestBed.inject(ApplicationRef);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('methods', () => {
    describe('getEnginesResource', () => {
      const engines: Engine[] = [
        {
          id: 1,
          name: 'Engine1',
          address: '192.168.1.2',
          broadcast: '192.168.1.255',
          mac: 'ff:ff:ff:ff:ff:f0',
          port: 9,
          autoStart: false,
        },
        {
          id: 2,
          name: 'Engine2',
          address: '192.168.1.3',
          broadcast: '192.168.1.255',
          mac: 'ff:ff:ff:ff:ff:f1',
          port: 9,
          autoStart: false,
        },
        {
          id: 3,
          name: 'Engine3',
          address: '192.168.1.4',
          broadcast: '192.168.1.255',
          mac: 'ff:ff:ff:ff:ff:f2',
          port: 9,
          autoStart: true,
        },
      ];

      it('should return "[]" as default value', () => {
        const resource = TestBed.runInInjectionContext(() => {
          const query = signal('');
          return service.getEnginesResource(query);
        });

        const value = resource.value();
        expect(value).toEqual([]);
      });

      it('should return the engine list with an empty query', async () => {
        const resource = TestBed.runInInjectionContext(() => {
          const query = signal('');
          return service.getEnginesResource(query);
        });

        TestBed.tick();

        const request = controller.expectOne({
          method: 'GET',
          url: '/api/engines?query=',
        });
        expect(resource.isLoading()).toBeTruthy();
        request.flush(engines);

        await appRef.whenStable();

        expect(resource.isLoading()).toBeFalsy();
        expect(resource.value()).toEqual(engines);
      });


      it('should return the engine list with a filed query', async () => {
        const resource = TestBed.runInInjectionContext(() => {
          const query = signal('eng');
          return service.getEnginesResource(query);
        });

        TestBed.tick();

        const request = controller.expectOne({
          method: 'GET',
          url: '/api/engines?query=eng',
        });
        expect(resource.isLoading()).toBeTruthy();
        request.flush(engines);

        await appRef.whenStable();

        expect(resource.isLoading()).toBeFalsy();
        expect(resource.value()).toEqual(engines);
      });
    });

    describe('getEngineByIdResource', () => {
      const engine: Engine = {
        id: 42,
        name: 'Engine42',
        address: '192.168.1.42',
        broadcast: '192.168.1.255',
        mac: 'ff:ff:ff:ff:ff:42',
        port: 9,
        autoStart: false,
      };

      it('should return the target engine', async () => {
        const resource = TestBed.runInInjectionContext(() => {
          const engineId = signal(42);
          return service.getEngineByIdResource(engineId);
        });

        TestBed.tick();

        const request = controller.expectOne({
          method: 'GET',
          url: '/api/engines/42',
        });
        expect(resource.isLoading()).toBeTruthy();
        request.flush(engine);

        await appRef.whenStable();

        expect(resource.isLoading()).toBeFalsy();
        expect(resource.value()).toEqual(engine);
      });

      it('should has no value', async () => {
        const resource = TestBed.runInInjectionContext(() => {
          const engineId = signal(42);
          return service.getEngineByIdResource(engineId);
        });

        TestBed.tick();

        const request = controller.expectOne({
          method: 'GET',
          url: '/api/engines/42',
        });
        expect(resource.isLoading()).toBeTruthy();
        request.flush(null, {
          status: 404,
          statusText: '404',
        });

        await appRef.whenStable();

        expect(resource.isLoading()).toBeFalsy();
        expect(resource.hasValue()).toBeFalsy();
      });
    });

    describe('getEngineStatusByIdResource', () => {
      it('should return the "started" status', async () => {
        const resource = TestBed.runInInjectionContext(() => {
          const engineId = signal(42);
          return service.getEngineStatusByIdResource(engineId);
        });

        TestBed.tick();

        const request = controller.expectOne({
          method: 'GET',
          url: '/api/engines/42/status',
        });

        request.flush({ status: 'started' });

        await appRef.whenStable();

        expect(resource.value()).toEqual('started');
      });

      it('should return the "stopped" status', async () => {
        const resource = TestBed.runInInjectionContext(() => {
          const engineId = signal(42);
          return service.getEngineStatusByIdResource(engineId);
        });

        TestBed.tick();

        const request = controller.expectOne({
          method: 'GET',
          url: '/api/engines/42/status',
        });

        request.flush({ status: 'stopped' });

        await appRef.whenStable();

        expect(resource.value()).toEqual('stopped');
      });

      it('should has no value', async () => {
        const resource = TestBed.runInInjectionContext(() => {
          const engineId = signal(42);
          return service.getEngineStatusByIdResource(engineId);
        });

        TestBed.tick();

        const request = controller.expectOne({
          method: 'GET',
          url: '/api/engines/42/status',
        });

        request.flush(null, { status: 404, statusText: '404' });

        await appRef.whenStable();

        expect(resource.hasValue()).toBeFalsy();
      });
    })

    describe('wakeupEngineById', () => {
      it('should return the "started" status', async () => {
        const response$ = service.wakeupEngineById(42);
        const response = firstValueFrom(response$);

        const request = controller.expectOne({
          method: 'POST',
          url: '/api/engines/42/wakeup',
        });

        request.flush({ status: 'started' });

        const result = await response;
        expect(result).toBe('started');
      });

      it('should return the "stopped" status', async () => {
        const response$ = service.wakeupEngineById(42);
        const response = firstValueFrom(response$);

        const request = controller.expectOne({
          method: 'POST',
          url: '/api/engines/42/wakeup',
        });

        request.flush({ status: 'stopped' });

        const result = await response;
        expect(result).toBe('stopped');
      });

      it('should return undefined', async () => {
        const response$ = service.wakeupEngineById(42);
        const response = firstValueFrom(response$);

        const request = controller.expectOne({
          method: 'POST',
          url: '/api/engines/42/wakeup',
        });

        request.flush(null, { status: 404, statusText: '404' });

        let error;
        try {
          await response;
        } catch (e) {
          error = e;
        } finally {
          expect(error).toBeDefined();
        }
      });
    });
  });

  afterEach(() => {
    controller.verify();
  })
});
