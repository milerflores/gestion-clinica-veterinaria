import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { RolUsuario } from '../../../core/models/usuario.class';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email: string = '';
  contrasena: string = '';
  rolSeleccionado: RolUsuario = RolUsuario.ADMIN;

  error: string = '';
  cargando: boolean = false;

  RolUsuario = RolUsuario;

  constructor(private authService: AuthService) {}

  onLogin(): void {
    this.error = '';
    this.cargando = true;

    const exito = this.authService.login(this.email, this.contrasena);

    if (exito) {
      this.authService.redirigirSegunRol();
    } else {
      this.error = 'Correo o contraseña incorrectos.';
      this.cargando = false;
    }
  }

  onCambiarRol(rol: RolUsuario): void {
    this.rolSeleccionado = rol;
    this.error = '';

    if (rol === RolUsuario.ADMIN) {
      this.email = 'admin@oasis.com';
      this.contrasena = '111';
    } else {
      this.email = 'cliente@oasis.com';
      this.contrasena = '111';
    }
  }
}
