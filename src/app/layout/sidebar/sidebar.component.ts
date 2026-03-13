import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

export interface MenuItem {
  icono: string;
  etiqueta: string;
  ruta: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  @Input() menuItems: MenuItem[] = [];
  @Input() nombreUsuario: string = '';
  @Input() rolUsuario: string = '';
  @Input() inicialesUsuario: string = '';

  @Output() cerrarSesion = new EventEmitter<void>();

  onCerrarSesion(): void {
    this.cerrarSesion.emit();
  }
}
