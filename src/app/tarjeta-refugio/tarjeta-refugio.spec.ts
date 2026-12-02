import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaRefugio } from './tarjeta-refugio';
import { Refugio } from '../modelos/refugio';

describe('TarjetaRefugio', () => {
  let component: TarjetaRefugio;
  let fixture: ComponentFixture<TarjetaRefugio>;

  const refugioPrueba: Refugio = {
    nombre: 'Refugio El Paraíso',
    capacidad: 50,
    senderoId: 'SND001',
    tieneAgua: true,
    servicios: ['Camping'],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaRefugio],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaRefugio);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('refugio', refugioPrueba);

    fixture.detectChanges();
  });

  it('debe mostrar el nombre del refugio', () => {
    const elemento: HTMLElement = fixture.nativeElement;

    expect(elemento.textContent).toContain('Refugio El Paraíso');
  });
});
