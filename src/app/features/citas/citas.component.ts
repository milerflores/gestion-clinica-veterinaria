import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitasService } from './servicios/citas.service';
import { MascotasService } from '../mascotas/services/mascotas.service';
import { PropietariosService } from '../propietarios/services/propietarios.service';
import { StorageService } from '../../core/services/storage.service';
import { Cita, EstadoCita } from '../../core/models/cita.model';
import { Mascota } from '../../core/models/mascota.model';
import { Propietario } from '../../core/models/propietario.class';
import { Veterinario } from '../../core/models/veterinario.class';
import { ListaCitaComponent } from './componentes/lista-cita/lista-cita.component';
import { FormCitaComponent } from './componentes/form-cita/form-cita.component';
import { CalendarioCitaComponent } from './componentes/calendario-cita/calendario-cita.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

type Vista = 'lista' | 'calendario' | 'formulario';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [
    CommonModule,
    ListaCitaComponent,
    FormCitaComponent,
    CalendarioCitaComponent,
    ConfirmDialogComponent,
  ],
  templateUrl: './citas.component.html',
})
export class CitasComponent implements OnInit {
  citas: Cita[] = [];
  mascotas: Mascota[] = [];
  propietarios: Propietario[] = [];
  veterinarios: Veterinario[] = [];
  citaEditar: Cita | null = null;
  citaEliminarId: string = '';
  vista: Vista = 'lista';
  mostrarConfirm: boolean = false;

  constructor(
    private citasService: CitasService,
    private mascotasService: MascotasService,
    private propietariosService: PropietariosService,
    private storage: StorageService,
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.citas = this.citasService.obtenerTodas();
    this.mascotas = this.mascotasService.obtenerTodas();
    this.propietarios = this.propietariosService.obtenerTodos();
    this.veterinarios = (this.storage.obtener<Veterinario[]>('veterinarios') ?? []).map(
      (v) => new Veterinario(v),
    );
  }

  onNueva(): void {
    this.citaEditar = null;
    this.vista = 'formulario';
  }

  onEditar(cita: Cita): void {
    this.citaEditar = cita;
    this.vista = 'formulario';
  }

  onEliminar(id: string): void {
    this.citaEliminarId = id;
    this.mostrarConfirm = true;
  }

  onConfirmarEliminar(): void {
    this.citasService.eliminar(this.citaEliminarId);
    this.mostrarConfirm = false;
    this.cargarDatos();
  }

  onGuardar(cita: Cita): void {
    if (this.citaEditar) {
      this.citasService.actualizar(cita);
    } else {
      this.citasService.guardar(cita);
    }
    this.vista = 'lista';
    this.cargarDatos();
  }

  onCancelar(): void {
    this.vista = 'lista';
    this.citaEditar = null;
  }

  setVista(vista: Vista): void {
    this.vista = vista;
  }
}
