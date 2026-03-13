export enum EstadoCita {
  PROGRAMADA = 'Programada',
  EN_CURSO = 'En curso',
  COMPLETADA = 'Completada',
  CANCELADA = 'Cancelada',
  PENDIENTE = 'Pendiente',
}

export enum TipoCita {
  CONSULTA_GENERAL = 'Consulta general',
  VACUNACION = 'Vacunación',
  CIRUGIA = 'Cirugía',
  CONTROL = 'Control',
  DESPARASITACION = 'Desparasitación',
  ESTETICA = 'Estética',
  URGENCIA = 'Urgencia',
}

export class Cita {
  id: string;
  mascotaId: string;
  propietarioId: string;
  veterinarioId: string;
  fecha: Date;
  hora: string;
  tipo: TipoCita;
  estado: EstadoCita;
  motivo: string;
  notas?: string;

  constructor(data: Partial<Cita>) {
    this.id = data.id ?? crypto.randomUUID();
    this.mascotaId = data.mascotaId ?? '';
    this.propietarioId = data.propietarioId ?? '';
    this.veterinarioId = data.veterinarioId ?? '';
    this.fecha = data.fecha ? new Date(data.fecha) : new Date();
    this.hora = data.hora ?? '08:00';
    this.tipo = data.tipo ?? TipoCita.CONSULTA_GENERAL;
    this.estado = data.estado ?? EstadoCita.PROGRAMADA;
    this.motivo = data.motivo ?? '';
    this.notas = data.notas;
  }

  esProxima(): boolean {
    const ahora = new Date();
    const tresDias = new Date();
    tresDias.setDate(ahora.getDate() + 3);
    return this.fecha >= ahora && this.fecha <= tresDias;
  }

  getFechaHoraTexto(): string {
    return `${this.fecha.toLocaleDateString('es-PE')} a las ${this.hora}`;
  }
}
