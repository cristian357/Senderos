import { Injectable, signal, computed } from '@angular/core';

interface MochilaItem {
  nombre: string;
  listo: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Mochila {
  private items = signal<MochilaItem[]>([]);

  verItems = this.items.asReadonly();

  faltan = computed(() => this.items().filter((item) => !item.listo).length);

  agregarItem(nombre: string): void {
    this.items.update((items) => [...items, { nombre, listo: false }]);
  }

  marcarListo(nombre: string): void {
    this.items.update((items) =>
      items.map((item) => (item.nombre === nombre ? { ...item, listo: true } : item)),
    );
  }
}
