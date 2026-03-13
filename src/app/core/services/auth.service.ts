import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Usuario, RolUsuario } from '../models/usuario.class';
import { StorageService } from './storage.service';

const USUARIOS_DEMO = [
  {
    id: 'u1',
    nombres: 'Julio',
    apellidos: 'Alvarez',
    email: 'admin@oasis.com',
    contrasena: '111',
    rol: RolUsuario.ADMIN,
    telefono: '999999999',
  },
  {
    id: 'u2',
    nombres: 'Carlos',
    apellidos: 'Torres',
    email: 'cliente@oasis.com',
    contrasena: '111',
    rol: RolUsuario.CLIENTE,
    telefono: '987654321',
  },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly CLAVE_SESION = 'usuario_sesion';

  constructor(
    private storage: StorageService,
    private router: Router,
  ) {}

  login(email: string, contrasena: string): boolean {
    const encontrado = USUARIOS_DEMO.find((u) => u.email === email && u.contrasena === contrasena);

    if (!encontrado) return false;

    const usuario = new Usuario(encontrado);
    this.storage.guardar(this.CLAVE_SESION, usuario);
    return true;
  }

  logout(): void {
    this.storage.eliminar(this.CLAVE_SESION);
    this.router.navigate(['/auth/login']);
  }

  getUsuarioActual(): Usuario | null {
    const data = this.storage.obtener<Usuario>(this.CLAVE_SESION);
    if (!data) return null;

    return new Usuario(data);
  }

  estaAutenticado(): boolean {
    return this.getUsuarioActual() !== null;
  }

  getRol(): RolUsuario | null {
    return this.getUsuarioActual()?.rol ?? null;
  }

  esAdmin(): boolean {
    return this.getRol() === RolUsuario.ADMIN;
  }

  esCliente(): boolean {
    return this.getRol() === RolUsuario.CLIENTE;
  }

  redirigirSegunRol(): void {
    if (this.esAdmin()) {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/client']);
    }
  }
}
