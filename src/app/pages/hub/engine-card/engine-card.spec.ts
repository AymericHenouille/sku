import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EngineCard } from './engine-card';
import { EngineService } from '../../../features/engines';

describe('EngineCard', () => {
  let service: EngineService;
  let fixture: ComponentFixture<EngineCard>;
  let component: EngineCard;

  beforeEach(() => {
    service = {
      getEnginesResource: vi.fn<EngineService['getEnginesResource']>(),
      getEngineByIdResource: vi.fn<EngineService['getEngineByIdResource']>(),
      getEngineStatusByIdResource: vi.fn<EngineService['getEngineStatusByIdResource']>(),
    } as unknown as EngineService;
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EngineCard],
      providers: [
        {
          provide: EngineService,
          useValue: service,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EngineCard);
    component = fixture.componentInstance;
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
