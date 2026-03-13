export class RegistroMedico {
  id: string;
  mascotaId: string;
  veterinarioId: string;
  citaId?: string;
  fecha: Date;
  diagnostico: string;
  tratamiento: string;
  peso: number;
  temperatura: number;
  notas?: string;
  fechaSeguimiento?: Date;

  constructor(data: Partial<RegistroMedico>) {
    this.id = data.id ?? crypto.randomUUID();
    this.mascotaId = data.mascotaId ?? '';
    this.veterinarioId = data.veterinarioId ?? '';
    this.citaId = data.citaId;
    this.fecha = data.fecha ? new Date(data.fecha) : new Date();
    this.diagnostico = data.diagnostico ?? '';
    this.tratamiento = data.tratamiento ?? '';
    this.peso = data.peso ?? 0;
    this.temperatura = data.temperatura ?? 0;
    this.notas = data.notas;
    this.fechaSeguimiento = data.fechaSeguimiento ? new Date(data.fechaSeguimiento) : undefined;
  }

  tieneSeguimientoPendiente(): boolean {
    if (!this.fechaSeguimiento) return false;
    return this.fechaSeguimiento >= new Date();
  }

  getFechaTexto(): string {
    return this.fecha.toLocaleDateString('es-PE', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
