import { TestBed } from '@angular/core/testing';
import { Mochila } from './mochila';

describe('Mochila', () => {
  let service: Mochila;

  beforeEach(() => {
    TestBed.configureTestingModule({});

    service = TestBed.inject(Mochila);
  });

  it('debe agregar un objeto a la lista', () => {
    service.agregarItem('Agua');

    expect(service.verItems().length).toBe(1);

    expect(service.verItems()[0].nombre).toBe('Agua');
  });

  it('debe disminuir los objetos pendientes al marcar uno', () => {
    service.agregarItem('Agua');
    service.agregarItem('Linterna');

    expect(service.faltan()).toBe(2);

    service.marcarListo('Agua');

    expect(service.faltan()).toBe(1);
  });
});
