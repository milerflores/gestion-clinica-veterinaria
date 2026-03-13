import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Propietario } from '../../../../core/models/propietario.class';

@Component({
  selector: 'app-form-propietario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-propietario.component.html',
})
export class FormPropietarioComponent implements OnInit {
  @Input() propietario: Propietario | null = null;
  @Output() guardado = new EventEmitter<Propietario>();
  @Output() cancelado = new EventEmitter<void>();

  nombres: string = '';
  apellidos: string = '';
  email: string = '';
  telefono: string = '';
  dni: string = '';
  direccion: string = '';
  ciudad: string = '';
  error: string = '';

  ngOnInit(): void {
    if (this.propietario) {
      this.nombres = this.propietario.nombres;
      this.apellidos = this.propietario.apellidos;
      this.email = this.propietario.email;
      this.telefono = this.propietario.telefono;
      this.dni = this.propietario.dni;
      this.direccion = this.propietario.direccion;
      this.ciudad = this.propietario.ciudad;
    }
  }

  onGuardar(): void {
    this.error = '';

    if (!this.nombres || !this.apellidos || !this.email || !this.dni) {
      this.error = 'Por favor completa los campos obligatorios.';
      return;
    }

    const nuevo = new Propietario({
      id: this.propietario?.id,
      nombres: this.nombres,
      apellidos: this.apellidos,
      email: this.email,
      telefono: this.telefono,
      dni: this.dni,
      direccion: this.direccion,
      ciudad: this.ciudad,
    });

    this.guardado.emit(nuevo);
  }

  onCancelar(): void {
    this.cancelado.emit();
  }
}
