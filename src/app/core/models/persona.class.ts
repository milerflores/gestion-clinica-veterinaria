export abstract class Persona {
  id: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  fechaCreacion: Date;

  constructor(data: Partial<Persona>) {
    this.id = data.id ?? crypto.randomUUID();
    this.nombres = data.nombres ?? '';
    this.apellidos = data.apellidos ?? '';
    this.email = data.email ?? '';
    this.telefono = data.telefono ?? '';
    this.fechaCreacion = data.fechaCreacion ?? new Date();
  }

  getNombreCompleto(): string {
    return `${this.nombres} ${this.apellidos}`;
  }

  getIniciales(): string {
    return `${this.nombres[0]}${this.apellidos[0]}`.toUpperCase();
  }

  abstract getRol(): string;
}
