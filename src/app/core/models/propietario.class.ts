import { Persona } from './persona.class';

export class Propietario extends Persona {
  dni: string;
  direccion: string;
  ciudad: string;

  constructor(data: Partial<Propietario>) {
    super(data);
    this.dni = data.dni ?? '';
    this.direccion = data.direccion ?? '';
    this.ciudad = data.ciudad ?? '';
  }

  override getRol(): string {
    return 'Propietario';
  }
}
