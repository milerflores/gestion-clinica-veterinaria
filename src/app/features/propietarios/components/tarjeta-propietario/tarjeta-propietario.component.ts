import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Propietario } from '../../../../core/models/propietario.class';

@Component({
  selector: 'app-tarjeta-propietario',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta-propietario.component.html',
})
export class TarjetaPropietarioComponent {
  @Input() propietario!: Propietario;
  @Output() seleccionado = new EventEmitter<Propietario>();
  @Output() editar = new EventEmitter<Propietario>();
  @Output() eliminar = new EventEmitter<string>();

  onSeleccionar() {
    this.seleccionado.emit(this.propietario);
  }

  onEditar() {
    this.editar.emit(this.propietario);
  }

  onEliminar() {
    this.eliminar.emit(this.propietario.id);
  }
}
