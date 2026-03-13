import { Injectable } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';
import { Mascota } from '../../core/models/mascota.model';
import { Propietario } from '../../core/models/propietario.class';
import { Cita, EstadoCita } from '../../core/models/cita.model';
import { RegistroMedico } from '../../core/models/registro-medico.model';

export interface EstadisticasDashboard {
  totalMascotas: number;
  totalPropietarios: number;
  citasHoy: number;
  citasSemana: number;
  citasPendientes: number;
  citasCompletadas: number;
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(private storage: StorageService) {}

  getEstadisticas(): EstadisticasDashboard {
    const mascotas = this.storage.obtener<Mascota[]>('mascotas') ?? [];
    const propietarios = this.storage.obtener<Propietario[]>('propietarios') ?? [];
    const citas = this.storage.obtener<Cita[]>('citas') ?? [];

    const hoy = new Date();
    const hoyStr = hoy.toDateString();

    const inicioSemana = new Date(hoy);
    inicioSemana.setDate(hoy.getDate() - hoy.getDay());
    const finSemana = new Date(inicioSemana);
    finSemana.setDate(inicioSemana.getDate() + 6);

    return {
      totalMascotas: mascotas.length,
      totalPropietarios: propietarios.length,
      citasHoy: citas.filter((c) => new Date(c.fecha).toDateString() === hoyStr).length,
      citasSemana: citas.filter((c) => {
        const fecha = new Date(c.fecha);
        return fecha >= inicioSemana && fecha <= finSemana;
      }).length,
      citasPendientes: citas.filter(
        (c) => c.estado === EstadoCita.PENDIENTE || c.estado === EstadoCita.PROGRAMADA,
      ).length,
      citasCompletadas: citas.filter((c) => c.estado === EstadoCita.COMPLETADA).length,
    };
  }

  getCitasHoy(): Cita[] {
    const citas = this.storage.obtener<Cita[]>('citas') ?? [];
    const hoyStr = new Date().toDateString();
    return citas.filter((c) => new Date(c.fecha).toDateString() === hoyStr);
  }
}
