import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota, Especie } from '../../../../core/models/mascota.model';
import { TarjetaMascotaComponent } from '../tajeta-mascota/tarjeta-mascota.component';

@Component({
  selector: 'app-lista-mascota',
  standalone: true,
  imports: [CommonModule, FormsModule, TarjetaMascotaComponent],
  templateUrl: './lista-mascota.component.html',
})
export class ListaMascotatComponent {
  @Input() set mascotas(value: Mascota[]) {
    this._mascotas = value;
    this.mascotasFiltradas = value;
  }

  @Output() verDetalle = new EventEmitter<Mascota>();
  @Output() editar = new EventEmitter<Mascota>();
  @Output() eliminar = new EventEmitter<string>();

  _mascotas: Mascota[] = [];
  mascotasFiltradas: Mascota[] = [];
  termino: string = '';
  especieFiltro: string = '';
  especies = Object.values(Especie);

  filtrar(): void {
    const lower = this.termino.toLowerCase();
    this.mascotasFiltradas = this._mascotas.filter((m) => {
      const coincideTexto =
        m.nombre.toLowerCase().includes(lower) || m.raza.toLowerCase().includes(lower);
      const coincideEspecie = !this.especieFiltro || m.especie === this.especieFiltro;
      return coincideTexto && coincideEspecie;
    });
  }
}
