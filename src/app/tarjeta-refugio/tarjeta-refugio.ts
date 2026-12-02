import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Refugio } from '../modelos/refugio';

@Component({
  imports: [],
  selector: 'app-tarjeta-refugio',
  styleUrl: './tarjeta-refugio.css',
  templateUrl: './tarjeta-refugio.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TarjetaRefugio {
  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();

  reservarRefugio(): void {
    this.reservar.emit(this.refugio().senderoId);
  }
}
