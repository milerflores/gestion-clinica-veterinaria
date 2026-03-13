import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MascotasService } from './services/mascotas.service';
import { PropietariosService } from '../propietarios/services/propietarios.service';
import { Mascota } from '../../core/models/mascota.model';
import { Propietario } from '../../core/models/propietario.class';
import { ListaMascotatComponent } from './components/lista-mascota/lista-mascota.component';
import { FormMascotaComponent } from './components/form-mascota/form-mascota.component';
import { DetalleMascotaComponent } from './components/detalle-mascota/detalle-mascota.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

type Vista = 'lista' | 'formulario' | 'detalle';

@Component({
  selector: 'app-mascotas',
  standalone: true,
  imports: [
    CommonModule,
    ListaMascotatComponent,
    FormMascotaComponent,
    DetalleMascotaComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './mascotas.component.html',
})
export class MascotasComponent implements OnInit {
  mascotas: Mascota[] = [];
  propietarios: Propietario[] = [];
  mascotaEditar: Mascota | null = null;
  mascotaDetalle: Mascota | null = null;
  mascotaEliminarId: string = '';
  vista: Vista = 'lista';
  mostrarConfirm: boolean = false;

  constructor(
    private mascotasService: MascotasService,
    private propietariosService: PropietariosService,
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.mascotas = this.mascotasService.obtenerTodas();
    this.propietarios = this.propietariosService.obtenerTodos();
  }

  onNuevo(): void {
    this.mascotaEditar = null;
    this.vista = 'formulario';
  }

  onVerDetalle(mascota: Mascota): void {
    this.mascotaDetalle = mascota;
    this.vista = 'detalle';
  }

  onEditar(mascota: Mascota): void {
    this.mascotaEditar = mascota;
    this.vista = 'formulario';
  }

  onEliminar(id: string): void {
    this.mascotaEliminarId = id;
    this.mostrarConfirm = true;
  }

  onConfirmarEliminar(): void {
    this.mascotasService.eliminar(this.mascotaEliminarId);
    this.mostrarConfirm = false;
    this.cargarDatos();
  }

  onGuardar(mascota: Mascota): void {
    if (this.mascotaEditar) {
      this.mascotasService.actualizar(mascota);
    } else {
      this.mascotasService.guardar(mascota);
    }
    this.vista = 'lista';
    this.cargarDatos();
  }

  onVolver(): void {
    this.vista = 'lista';
    this.mascotaDetalle = null;
    this.mascotaEditar = null;
  }

  getPropietario(id: string): Propietario | null {
    return this.propietarios.find((p) => p.id === id) ?? null;
  }
}
