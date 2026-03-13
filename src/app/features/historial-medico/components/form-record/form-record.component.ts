import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegistroMedico } from '../../../../core/models/registro-medico.model';
import { Mascota } from '../../../../core/models/mascota.model';
import { Veterinario } from '../../../../core/models/veterinario.class';

@Component({
  selector: 'app-form-record',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-record.component.html',
})
export class FormRecordComponent implements OnInit {
  @Input() registro: RegistroMedico | null = null;
  @Input() mascotas: Mascota[] = [];
  @Input() veterinarios: Veterinario[] = [];
  @Output() guardado = new EventEmitter<RegistroMedico>();
  @Output() cancelado = new EventEmitter<void>();

  mascotaId: string = '';
  veterinarioId: string = '';
  fecha: string = '';
  diagnostico: string = '';
  tratamiento: string = '';
  peso: number = 0;
  temperatura: number = 0;
  notas: string = '';
  fechaSeguimiento: string = '';
  error: string = '';

  ngOnInit(): void {
    if (this.registro) {
      this.mascotaId = this.registro.mascotaId;
      this.veterinarioId = this.registro.veterinarioId;
      this.fecha = new Date(this.registro.fecha).toISOString().split('T')[0];
      this.diagnostico = this.registro.diagnostico;
      this.tratamiento = this.registro.tratamiento;
      this.peso = this.registro.peso;
      this.temperatura = this.registro.temperatura;
      this.notas = this.registro.notas ?? '';
      this.fechaSeguimiento = this.registro.fechaSeguimiento
        ? new Date(this.registro.fechaSeguimiento).toISOString().split('T')[0]
        : '';
    } else {
      this.fecha = new Date().toISOString().split('T')[0];
    }
  }

  onGuardar(): void {
    this.error = '';

    if (!this.mascotaId || !this.veterinarioId || !this.diagnostico || !this.tratamiento) {
      this.error = 'Por favor completa los campos obligatorios.';
      return;
    }

    const nuevo = new RegistroMedico({
      id: this.registro?.id,
      mascotaId: this.mascotaId,
      veterinarioId: this.veterinarioId,
      fecha: new Date(this.fecha),
      diagnostico: this.diagnostico,
      tratamiento: this.tratamiento,
      peso: this.peso,
      temperatura: this.temperatura,
      notas: this.notas || undefined,
      fechaSeguimiento: this.fechaSeguimiento ? new Date(this.fechaSeguimiento) : undefined,
    });

    this.guardado.emit(nuevo);
  }

  onCancelar(): void {
    this.cancelado.emit();
  }
}
