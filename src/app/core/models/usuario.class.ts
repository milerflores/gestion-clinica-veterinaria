import { Persona } from './persona.class';

export enum RolUsuario {
  ADMIN = 'admin',
  CLIENTE = 'cliente',
}

export class Usuario extends Persona {
  rol: RolUsuario;
  activo: boolean;
  contrasena: string;

  constructor(data: Partial<Usuario>) {
    super(data);
    this.rol = data.rol ?? RolUsuario.CLIENTE;
    this.activo = data.activo ?? true;
    this.contrasena = data.contrasena ?? '';
  }

  getRol(): string {
    return this.rol;
  }

  esAdmin(): boolean {
    return this.rol === RolUsuario.ADMIN;
  }
}
