import { Refugio } from '../modelos/refugio';

export const refugios: Refugio[] = [
  {
    nombre: 'Refugio El Paraíso',
    capacidad: 50,
    senderoId: 'SND001',
    tieneAgua: true,
    servicios: ['agua potable', 'comedor', 'duchas', 'electricidad'],
  },
  {
    nombre: 'Refugio La Montaña',
    capacidad: 30,
    senderoId: 'SND002',
    tieneAgua: false,
    servicios: ['área de camping', 'fogones', 'baño seco'],
  },
  {
    nombre: 'Refugio Los Pinos',
    capacidad: 20,
    senderoId: 'SND003',
    tieneAgua: true,
    servicios: ['agua potable', 'zona de descanso', 'baños'],
  },
  {
    nombre: 'Refugio La Esperanza',
    capacidad: 40,
    senderoId: 'SND004',
    tieneAgua: false,
    servicios: ['área de camping', 'fogones', 'mesa de picnic'],
  },
];
