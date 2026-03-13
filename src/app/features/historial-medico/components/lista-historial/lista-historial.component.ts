import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegistroMedico } from '../../../../core/models/registro-medico.model';
import { Mascota } from '../../../../core/models/mascota.model';
import { Veterinario } from '../../../../core/models/veterinario.class';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-lista-historial',
  standalone: true,
  imports: [CommonModule, FormsModule, BadgeComponent],
  templateUrl: './lista-historial.component.html',
})
export class ListHistorialComponent {
  @Input() set registros(value: RegistroMedico[]) {
    this._registros = value;
    this.registrosFiltrados = value;
  }
  @Input() mascotas: Mascota[] = [];
  @Input() veterinarios: Veterinario[] = [];

  @Output() editar = new EventEmitter<RegistroMedico>();
  @Output() eliminar = new EventEmitter<string>();
  @Output() ver = new EventEmitter<RegistroMedico>();

  _registros: RegistroMedico[] = [];
  registrosFiltrados: RegistroMedico[] = [];
  terminoBusqueda: string = '';
  filtroMascota: string = '';

  filtrar(): void {
    const lower = this.terminoBusqueda.toLowerCase();
    this.registrosFiltrados = this._registros.filter((r) => {
      const coincideTexto =
        r.diagnostico.toLowerCase().includes(lower) || r.tratamiento.toLowerCase().includes(lower);
      const coincideMascota = !this.filtroMascota || r.mascotaId === this.filtroMascota;
      return coincideTexto && coincideMascota;
    });
  }

  limpiarFiltros(): void {
    this.terminoBusqueda = '';
    this.filtroMascota = '';
    this.registrosFiltrados = this._registros;
  }

  getNombreMascota(id: string): string {
    const m = this.mascotas.find((m) => m.id === id);
    return m ? `${m.nombre} (${m.especie})` : '—';
  }

  getNombreVeterinario(id: string): string {
    const v = this.veterinarios.find((v) => v.id === id);
    return v ? new Veterinario(v).getMostrarNombre() : '—';
  }
}
