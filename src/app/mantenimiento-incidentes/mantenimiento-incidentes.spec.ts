import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MantenimientoIncidentes } from './mantenimiento-incidentes';

describe('MantenimientoIncidentes', () => {
  let component: MantenimientoIncidentes;
  let fixture: ComponentFixture<MantenimientoIncidentes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MantenimientoIncidentes],
    }).compileComponents();

    fixture = TestBed.createComponent(MantenimientoIncidentes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
