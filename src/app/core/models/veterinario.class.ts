import { Persona } from './persona.class';

export enum EspecialidadVet {
  GENERAL = 'General',
  CIRUGIA = 'Cirugía',
  DERMATOLOGIA = 'Dermatología',
  ODONTOLOGIA = 'Odontología',
}

export class Veterinario extends Persona {
  especialidad: string;
  disponible: boolean;

  constructor(data: Partial<Veterinario>) {
    super(data);
    this.especialidad = data.especialidad ?? EspecialidadVet.GENERAL;
    this.disponible = data.disponible ?? true;
  }

  getRol(): string {
    return 'Veterinario';
  }

  getMostrarNombre(): string {
    return `Dr. ${this.getNombreCompleto()} - ${this.especialidad}`;
  }
}
