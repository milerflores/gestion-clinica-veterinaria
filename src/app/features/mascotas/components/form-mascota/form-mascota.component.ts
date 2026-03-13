import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota, Especie } from '../../../../core/models/mascota.model';
import { Propietario } from '../../../../core/models/propietario.class';

@Component({
  selector: 'app-form-mascota',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-mascota.component.html',
})
export class FormMascotaComponent implements OnInit {
  @Input() mascota: Mascota | null = null;
  @Input() propietarios: Propietario[] = [];
  @Output() guardado = new EventEmitter<Mascota>();
  @Output() cancelado = new EventEmitter<void>();

  nombre: string = '';
  especie: Especie = Especie.PERRO;
  raza: string = '';
  fechaNac: string = '';
  peso: number = 0;
  color: string = '';
  propietarioId: string = '';
  error: string = '';

  Especie = Especie;
  especieOpciones = Object.values(Especie);

  ngOnInit(): void {
    if (this.mascota) {
      this.nombre = this.mascota.nombre;
      this.especie = this.mascota.especie;
      this.raza = this.mascota.raza;
      this.peso = this.mascota.peso;
      this.color = this.mascota.color;
      this.propietarioId = this.mascota.propietarioId;
      this.fechaNac = this.mascota.fechaNacimiento
        ? new Date(this.mascota.fechaNacimiento).toISOString().split('T')[0]
        : '';
    }
  }

  onGuardar(): void {
    this.error = '';

    if (!this.nombre || !this.especie || !this.raza || !this.propietarioId) {
      this.error = 'Por favor completa los campos obligatorios.';
      return;
    }

    const nueva = new Mascota({
      id: this.mascota?.id,
      nombre: this.nombre,
      especie: this.especie,
      raza: this.raza,
      fechaNacimiento: this.fechaNac ? new Date(this.fechaNac) : null,
      peso: this.peso,
      color: this.color,
      propietarioId: this.propietarioId,
      activo: true,
    });

    this.guardado.emit(nueva);
  }

  onCancelar(): void {
    this.cancelado.emit();
  }
}
