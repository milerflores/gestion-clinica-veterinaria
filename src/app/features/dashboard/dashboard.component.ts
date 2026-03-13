import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardService, EstadisticasDashboard } from './dashboard.service';
import { StorageService } from '../../core/services/storage.service';
import { Cita, EstadoCita } from '../../core/models/cita.model';
import { Mascota } from '../../core/models/mascota.model';
import { Propietario } from '../../core/models/propietario.class';
import { Veterinario } from '../../core/models/veterinario.class';
import { CitaEstadoPipe } from '../../shared/pipes/cita-estado.pipe';

import { BadgeComponent } from '../../shared/components/badge/badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, CitaEstadoPipe, BadgeComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  estadisticas!: EstadisticasDashboard;
  citasHoy: Cita[] = [];
  mascotas: Mascota[] = [];
  propietarios: Propietario[] = [];
  veterinarios: Veterinario[] = [];

  EstadoCita = EstadoCita;

  constructor(
    private dashboardService: DashboardService,
    private storage: StorageService,
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.estadisticas = this.dashboardService.getEstadisticas();
    this.citasHoy = this.dashboardService.getCitasHoy();
    this.mascotas = this.storage.obtener<Mascota[]>('mascotas') ?? [];
    this.propietarios = this.storage.obtener<Propietario[]>('propietarios') ?? [];
    this.veterinarios = this.storage.obtener<Veterinario[]>('veterinarios') ?? [];
  }

  getNombreMascota(id: string): string {
    return this.mascotas.find((m) => m.id === id)?.nombre ?? 'Desconocida';
  }

  getNombrePropietario(id: string): string {
    const p = this.propietarios.find((p) => p.id === id);
    if (!p) return 'Desconocido';
    return new Propietario(p).getNombreCompleto();
  }

  getNombreVeterinario(id: string): string {
    const v = this.veterinarios.find((v) => v.id === id);
    if (!v) return 'Desconocido';
    return new Veterinario(v).getMostrarNombre();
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
