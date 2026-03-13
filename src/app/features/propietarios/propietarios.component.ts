import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropietariosService } from './services/propietarios.service';
import { Propietario } from '../../core/models/propietario.class';
import { ListaPropietarioComponent } from './components/lista-propietario/lista-propietario.component';
import { FormPropietarioComponent } from './components/form-propietario/form-propietario.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

type Vista = 'lista' | 'formulario';

@Component({
  selector: 'app-owners',
  standalone: true,
  imports: [
    CommonModule,
    ListaPropietarioComponent,
    FormPropietarioComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './propietarios.component.html',
})
export class PropietariosComponent implements OnInit {
  propietarios: Propietario[] = [];
  propietarioEditar: Propietario | null = null;
  propietarioEliminarId: string = '';
  vista: Vista = 'lista';
  mostrarConfirm: boolean = false;

  constructor(private PropietariosService: PropietariosService) {}

  ngOnInit(): void {
    this.cargarPropietarios();
  }

  private cargarPropietarios(): void {
    this.propietarios = this.PropietariosService.obtenerTodos();
  }

  onNuevo(): void {
    this.propietarioEditar = null;
    this.vista = 'formulario';
  }

  onEditar(propietario: Propietario): void {
    this.propietarioEditar = propietario;
    this.vista = 'formulario';
  }

  onEliminar(id: string): void {
    this.propietarioEliminarId = id;
    this.mostrarConfirm = true;
  }

  onConfirmarEliminar(): void {
    this.PropietariosService.eliminar(this.propietarioEliminarId);
    this.mostrarConfirm = false;
    this.cargarPropietarios();
  }

  onGuardar(propietario: Propietario): void {
    if (this.propietarioEditar) {
      this.PropietariosService.actualizar(propietario);
    } else {
      this.PropietariosService.guardar(propietario);
    }
    this.vista = 'lista';
    this.cargarPropietarios();
  }

  onCancelar(): void {
    this.vista = 'lista';
    this.propietarioEditar = null;
  }
}
