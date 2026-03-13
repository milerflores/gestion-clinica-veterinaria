import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascota } from '../../../../core/models/mascota.model';
import { MascotaEdadPipe } from '../../../../shared/pipes/mascota-edad.pipe';

import { BadgeComponent } from '../../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-tarjeta-mascota',
  standalone: true,
  imports: [CommonModule, MascotaEdadPipe, BadgeComponent],
  templateUrl: './tarjeta-mascota.component.html',
})
export class TarjetaMascotaComponent {
  @Input() mascota!: Mascota;
  @Output() seleccionado = new EventEmitter<Mascota>();
  @Output() verDetalle = new EventEmitter<Mascota>();
  @Output() editar = new EventEmitter<Mascota>();
  @Output() eliminar = new EventEmitter<string>();

  hover = false;

  getIconPath(): string {
    const iconos: Record<string, string> = {
      Perro: 'iconos/perro.svg',
      Gato: 'iconos/gato.svg',
      Ave: 'iconos/ave.svg',
      Otro: 'iconos/otro.svg',
    };
    return iconos[this.mascota.especie] ?? 'iconos/otro.svg';
  }
}
