import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuiaEstilo } from './guia-estilo';

describe('GuiaEstilo', () => {
  let component: GuiaEstilo;
  let fixture: ComponentFixture<GuiaEstilo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuiaEstilo],
    }).compileComponents();

    fixture = TestBed.createComponent(GuiaEstilo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
