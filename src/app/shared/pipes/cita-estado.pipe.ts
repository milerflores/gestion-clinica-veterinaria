import { Pipe, PipeTransform } from '@angular/core';
import { EstadoCita } from '../../core/models/cita.model';

@Pipe({
  name: 'citaEstado',
  standalone: true,
})
export class CitaEstadoPipe implements PipeTransform {
  transform(value: EstadoCita): string {
    const estados: Record<EstadoCita, string> = {
      [EstadoCita.PROGRAMADA]: 'Programada',
      [EstadoCita.PENDIENTE]: 'Pendiente',
      [EstadoCita.EN_CURSO]: 'En curso',
      [EstadoCita.COMPLETADA]: 'Completada',
      [EstadoCita.CANCELADA]: 'Cancelada',
    };
    return estados[value] ?? value;
  }
}
