import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { SidebarComponent, MenuItem } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterModule, SidebarComponent],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent implements OnInit {
  nombreUsuario: string = '';
  inicialesUsuario: string = '';

  menuItems: MenuItem[] = [
    { icono: '', etiqueta: 'Dashboard', ruta: '/admin/dashboard' },
    { icono: '', etiqueta: 'Propietarios', ruta: '/admin/propietarios' },
    { icono: '', etiqueta: 'Mascotas', ruta: '/admin/mascotas' },
    { icono: '', etiqueta: 'Citas', ruta: '/admin/citas' },
    { icono: '', etiqueta: 'Historial Médico', ruta: '/admin/historial' },
  ];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    const usuario = this.authService.getUsuarioActual();
    if (usuario) {
      this.nombreUsuario = usuario.getNombreCompleto();
      this.inicialesUsuario = usuario.getIniciales();
    }
  }

  onCerrarSesion(): void {
    this.authService.logout();
  }
}
