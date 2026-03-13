import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistorialMedicoService } from './services/historial-medico.service';
import { MascotasService } from '../mascotas/services/mascotas.service';
import { StorageService } from '../../core/services/storage.service';
import { RegistroMedico } from '../../core/models/registro-medico.model';
import { Mascota } from '../../core/models/mascota.model';
import { Veterinario } from '../../core/models/veterinario.class';
import { ListHistorialComponent } from './components/lista-historial/lista-historial.component';
import { FormRecordComponent } from './components/form-record/form-record.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { AlertBannerComponent } from '../../shared/components/alert-banner/alert-banner.component';

type Vista = 'lista' | 'formulario' | 'detalle';

@Component({
  selector: 'app-historial-medico',
  standalone: true,
  imports: [
    CommonModule,
    ListHistorialComponent,
    FormRecordComponent,
    ConfirmDialogComponent,
    AlertBannerComponent,
  ],
  templateUrl: './historial-medico.component.html',
})
export class HistorialMedicoComponent implements OnInit {
  registros: RegistroMedico[] = [];
  mascotas: Mascota[] = [];
  veterinarios: Veterinario[] = [];
  registroEditar: RegistroMedico | null = null;
  registroDetalle: RegistroMedico | null = null;
  registroEliminarId: string = '';
  vista: Vista = 'lista';
  mostrarConfirm: boolean = false;
  conSeguimiento: number = 0;

  constructor(
    private historialService: HistorialMedicoService,
    private mascotasService: MascotasService,
    private storage: StorageService,
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.registros = this.historialService.obtenerTodos();
    this.mascotas = this.mascotasService.obtenerTodas();
    this.veterinarios = (this.storage.obtener<Veterinario[]>('veterinarios') ?? []).map(
      (v) => new Veterinario(v),
    );
    this.conSeguimiento = this.historialService.obtenerConSeguimientoPendiente().length;
  }

  onNuevo(): void {
    this.registroEditar = null;
    this.vista = 'formulario';
  }

  onVer(registro: RegistroMedico): void {
    this.registroDetalle = registro;
    this.vista = 'detalle';
  }

  onEditar(registro: RegistroMedico): void {
    this.registroEditar = registro;
    this.vista = 'formulario';
  }

  onEliminar(id: string): void {
    this.registroEliminarId = id;
    this.mostrarConfirm = true;
  }

  onConfirmarEliminar(): void {
    this.historialService.eliminar(this.registroEliminarId);
    this.mostrarConfirm = false;
    this.cargarDatos();
  }

  onGuardar(registro: RegistroMedico): void {
    if (this.registroEditar) {
      this.historialService.actualizar(registro);
    } else {
      this.historialService.guardar(registro);
    }
    this.vista = 'lista';
    this.cargarDatos();
  }

  onVolver(): void {
    this.vista = 'lista';
    this.registroEditar = null;
    this.registroDetalle = null;
  }

  getNombreMascota(id: string): string {
    return this.mascotas.find((m) => m.id === id)?.nombre ?? '—';
  }

  getNombreVeterinario(id: string): string {
    const v = this.veterinarios.find((v) => v.id === id);
    return v ? new Veterinario(v).getMostrarNombre() : '—';
  }
}
