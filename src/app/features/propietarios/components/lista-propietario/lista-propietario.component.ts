import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Propietario } from '../../../../core/models/propietario.class';

import { TarjetaPropietarioComponent } from '../tarjeta-propietario/tarjeta-propietario.component';

@Component({
  selector: 'app-lista-propietario',
  standalone: true,
  imports: [CommonModule, FormsModule, TarjetaPropietarioComponent],
  templateUrl: './lista-propietario.component.html',
})
export class ListaPropietarioComponent {
  @Input() set propietarios(value: Propietario[]) {
    this._propietarios = value;
    this.propietariosFiltrados = value;
  }

  @Output() seleccionado = new EventEmitter<Propietario>();
  @Output() editar = new EventEmitter<Propietario>();
  @Output() eliminar = new EventEmitter<string>();

  _propietarios: Propietario[] = [];
  propietariosFiltrados: Propietario[] = [];
  termino: string = '';

  onBuscar(): void {
    const lower = this.termino.toLowerCase();
    this.propietariosFiltrados = this._propietarios.filter(
      (p) =>
        p.getNombreCompleto().toLowerCase().includes(lower) ||
        p.dni.toLowerCase().includes(lower) ||
        p.email.toLowerCase().includes(lower),
    );
  }
}
