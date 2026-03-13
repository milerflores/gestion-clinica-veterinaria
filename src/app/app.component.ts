import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StorageService } from './core/services/storage.service';
import {
  PROPIETARIOS_INICIALES,
  VETERINARIOS_INICIALES,
  MASCOTAS_INICIALES,
  CITAS_INICIALES,
  REGISTROS_INICIALES,
} from './core/data/datos-iniciales';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  constructor(private storage: StorageService) {}

  ngOnInit(): void {
    this.cargarDatosIniciales();
  }

  private cargarDatosIniciales() {
    if (!this.storage.existe('propietarios')) {
      this.storage.guardar('propietarios', PROPIETARIOS_INICIALES);
    }
    if (!this.storage.existe('veterinarios')) {
      this.storage.guardar('veterinarios', VETERINARIOS_INICIALES);
    }
    if (!this.storage.existe('mascotas')) {
      this.storage.guardar('mascotas', MASCOTAS_INICIALES);
    }
    if (!this.storage.existe('citas')) {
      this.storage.guardar('citas', CITAS_INICIALES);
    }
    if (!this.storage.existe('registros')) {
      this.storage.guardar('registros', REGISTROS_INICIALES);
    }
  }
  protected readonly title = signal('clinica-veterinaria');
}
