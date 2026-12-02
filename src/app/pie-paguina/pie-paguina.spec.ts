import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PiePaguina } from './pie-paguina';

describe('PiePaguina', () => {
  let component: PiePaguina;
  let fixture: ComponentFixture<PiePaguina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PiePaguina],
    }).compileComponents();

    fixture = TestBed.createComponent(PiePaguina);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
