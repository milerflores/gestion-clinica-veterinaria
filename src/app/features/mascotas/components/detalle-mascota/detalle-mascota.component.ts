import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascota } from '../../../../core/models/mascota.model';
import { Propietario } from '../../../../core/models/propietario.class';
import { Cita } from '../../../../core/models/cita.model';
import { RegistroMedico } from '../../../../core/models/registro-medico.model';
import { StorageService } from '../../../../core/services/storage.service';
import { MascotaEdadPipe } from '../../../../shared/pipes/mascota-edad.pipe';
import { CitaEstadoPipe } from '../../../../shared/pipes/cita-estado.pipe';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';

type TabActivo = 'citas' | 'historial' | 'vacunas';

@Component({
  selector: 'app-detalle-mascota',
  standalone: true,
  imports: [CommonModule, MascotaEdadPipe, CitaEstadoPipe, BadgeComponent],
  templateUrl: './detalle-mascota.component.html',
})
export class DetalleMascotaComponent implements OnInit {
  @Input() mascota!: Mascota;
  @Input() propietario: Propietario | null = null;
  @Output() volver = new EventEmitter<void>();
  @Output() agendarCita = new EventEmitter<void>();

  citas: Cita[] = [];
  registros: RegistroMedico[] = [];

  tabActivo: TabActivo = 'citas';

  constructor(private storage: StorageService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    const todasCitas = this.storage.obtener<Cita[]>('citas') ?? [];
    this.citas = todasCitas.filter((c) => c.mascotaId === this.mascota.id).map((c) => new Cita(c));

    const todosRegistros = this.storage.obtener<RegistroMedico[]>('registros') ?? [];
    this.registros = todosRegistros
      .filter((r) => r.mascotaId === this.mascota.id)
      .map((r) => new RegistroMedico(r));
  }

  setTab(tab: TabActivo): void {
    this.tabActivo = tab;
  }

  getIconPath(): string {
    const iconos: Record<string, string> = {
      Perro: 'iconos/perro.svg',
      Gato: 'iconos/gato.svg',
      Ave: 'iconos/ave.svg',
      Otro: 'iconos/otro.svg',
    };
    return iconos[this.mascota.especie] ?? 'iconos/otro.svg';
  }
}
