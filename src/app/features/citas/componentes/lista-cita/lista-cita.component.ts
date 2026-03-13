import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cita, EstadoCita, TipoCita } from '../../../../core/models/cita.model';
import { Mascota } from '../../../../core/models/mascota.model';
import { Propietario } from '../../../../core/models/propietario.class';
import { Veterinario } from '../../../../core/models/veterinario.class';
import { CitaEstadoPipe } from '../../../../shared/pipes/cita-estado.pipe';

import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { ResaltarProntoDirective } from '../../../../shared/directives/resaltar-pronto.directive';

@Component({
  selector: 'app-lista-cita',
  standalone: true,
  imports: [CommonModule, FormsModule, CitaEstadoPipe, BadgeComponent, ResaltarProntoDirective],
  templateUrl: './lista-cita.component.html',
})
export class ListaCitaComponent {
  @Input() set citas(value: Cita[]) {
    this._citas = value;
    this.citasFiltradas = value;
  }
  @Input() mascotas: Mascota[] = [];
  @Input() propietarios: Propietario[] = [];
  @Input() veterinarios: Veterinario[] = [];

  @Output() editar = new EventEmitter<Cita>();
  @Output() eliminar = new EventEmitter<string>();
  @Output() cambiarEstado = new EventEmitter<{ id: string; estado: EstadoCita }>();

  _citas: Cita[] = [];
  citasFiltradas: Cita[] = [];
  filtroEstado: string = '';
  filtroVet: string = '';

  EstadoCita = EstadoCita;
  estadoOpciones = Object.values(EstadoCita);

  filtrar(): void {
    this.citasFiltradas = this._citas.filter((c) => {
      const coincideEstado = !this.filtroEstado || c.estado === this.filtroEstado;
      const coincideVet = !this.filtroVet || c.veterinarioId === this.filtroVet;
      return coincideEstado && coincideVet;
    });
  }

  limpiarFiltros(): void {
    this.filtroEstado = '';
    this.filtroVet = '';
    this.citasFiltradas = this._citas;
  }

  getNombreMascota(id: string): string {
    return this.mascotas.find((m) => m.id === id)?.nombre ?? '—';
  }

  getNombrePropietario(id: string): string {
    const p = this.propietarios.find((p) => p.id === id);
    return p ? new Propietario(p).getNombreCompleto() : '—';
  }

  getNombreVeterinario(id: string): string {
    const v = this.veterinarios.find((v) => v.id === id);
    return v ? new Veterinario(v).getMostrarNombre() : '—';
  }

  getBadgeTipo(estado: EstadoCita): 'success' | 'warning' | 'danger' | 'info' | 'secondary' {
    const tipos = {
      [EstadoCita.COMPLETADA]: 'success',
      [EstadoCita.PENDIENTE]: 'warning',
      [EstadoCita.EN_CURSO]: 'info',
      [EstadoCita.CANCELADA]: 'danger',
      [EstadoCita.PROGRAMADA]: 'secondary',
    } as const;
    return tipos[estado];
  }
}
