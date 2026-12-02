import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PiePaguina } from './pie-paguina/pie-paguina';
import { refugios } from './datos/refugios';
import { TarjetaRefugio } from './tarjeta-refugio/tarjeta-refugio';
import { Refugio } from './modelos/refugio';

@Component({
  imports: [RouterOutlet, PiePaguina, TarjetaRefugio],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly refugios = signal<Refugio[]>(refugios);
  protected readonly totalReservas = signal(0);

  contarReserva(): void {
    this.totalReservas.update((total) => total + 1);
  }
}
