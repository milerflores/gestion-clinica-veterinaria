import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cita, TipoCita, EstadoCita } from '../../../../core/models/cita.model';
import { Mascota } from '../../../../core/models/mascota.model';
import { Veterinario } from '../../../../core/models/veterinario.class';

@Component({
  selector: 'app-form-cita',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-cita.component.html',
})
export class FormCitaComponent implements OnInit {
  @Input() cita: Cita | null = null;
  @Input() mascotas: Mascota[] = [];
  @Input() veterinarios: Veterinario[] = [];
  @Output() guardado = new EventEmitter<Cita>();
  @Output() cancelado = new EventEmitter<void>();

  mascotaId: string = '';
  veterinarioId: string = '';
  fecha: string = '';
  hora: string = '08:00';
  tipo: TipoCita = TipoCita.CONSULTA_GENERAL;
  estado: EstadoCita = EstadoCita.PROGRAMADA;
  motivo: string = '';
  notas: string = '';
  error: string = '';

  TipoCita = TipoCita;
  EstadoCita = EstadoCita;
  tipoOpciones = Object.values(TipoCita);
  estadoOpciones = Object.values(EstadoCita);

  horasDisponibles = [
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
  ];

  ngOnInit(): void {
    if (this.cita) {
      this.mascotaId = this.cita.mascotaId;
      this.veterinarioId = this.cita.veterinarioId;
      this.fecha = new Date(this.cita.fecha).toISOString().split('T')[0];
      this.hora = this.cita.hora;
      this.tipo = this.cita.tipo;
      this.estado = this.cita.estado;
      this.motivo = this.cita.motivo;
      this.notas = this.cita.notas ?? '';
    }
  }

  onGuardar(): void {
    this.error = '';

    if (!this.mascotaId || !this.veterinarioId || !this.fecha || !this.motivo) {
      this.error = 'Por favor completa los campos obligatorios.';
      return;
    }

    const mascota = this.mascotas.find((m) => m.id === this.mascotaId);

    const nueva = new Cita({
      id: this.cita?.id,
      mascotaId: this.mascotaId,
      propietarioId: mascota?.propietarioId ?? '',
      veterinarioId: this.veterinarioId,
      fecha: new Date(this.fecha),
      hora: this.hora,
      tipo: this.tipo,
      estado: this.estado,
      motivo: this.motivo,
      notas: this.notas || undefined,
    });

    this.guardado.emit(nueva);
  }

  onCancelar(): void {
    this.cancelado.emit();
  }
}
