export enum Especie {
  PERRO = 'Perro',
  GATO = 'Gato',
  AVE = 'Ave',
  OTRO = 'Otro',
}

export class Mascota {
  id: string;
  nombre: string;
  especie: Especie;
  raza: string;
  fechaNacimiento: Date | null;
  peso: number;
  color: string;
  propietarioId: string;
  activo: boolean;

  constructor(data: Partial<Mascota>) {
    this.id = data.id ?? crypto.randomUUID();
    this.nombre = data.nombre ?? '';
    this.especie = data.especie ?? Especie.PERRO;
    this.raza = data.raza ?? '';
    this.fechaNacimiento = data.fechaNacimiento ?? null;
    this.peso = data.peso ?? 0;
    this.color = data.color ?? '';
    this.propietarioId = data.propietarioId ?? '';
    this.activo = data.activo ?? true;
  }

  getEdad(): number | null {
    if (!this.fechaNacimiento) return null;

    const diferencia = Date.now() - this.fechaNacimiento.getTime();
    return Math.floor(diferencia / (1000 * 60 * 60 * 24 * 365));
  }

  getEdadTexto(): string {
    const edad = this.getEdad();
    if (edad === null) return 'Edad desconocida';

    return edad == 1 ? '1 año' : `${edad} años`;
  }
}
