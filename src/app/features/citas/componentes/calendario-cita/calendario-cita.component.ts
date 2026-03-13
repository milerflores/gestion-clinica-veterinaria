import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cita } from '../../../../core/models/cita.model';

interface DiaCalendario {
  numero: number;
  fecha: Date;
  esMesActual: boolean;
  esHoy: boolean;
  citas: Cita[];
}

@Component({
  selector: 'app-calendario-cita',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendario-cita.component.html',
})
export class CalendarioCitaComponent implements OnInit {
  @Input() set citas(value: Cita[]) {
    this._citas = value;
    this.generarCalendario();
  }

  @Output() diaSeleccionado = new EventEmitter<Date>();

  _citas: Cita[] = [];
  dias: DiaCalendario[] = [];
  diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  mesActual: Date = new Date();
  diaSelec: Date | null = null;
  citasDiaSeleccionado: Cita[] = [];

  ngOnInit(): void {
    this.generarCalendario();
  }

  getMesAnio(): string {
    return this.mesActual.toLocaleDateString('es-PE', {
      month: 'long',
      year: 'numeric',
    });
  }

  mesAnterior(): void {
    this.mesActual = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth() - 1, 1);
    this.generarCalendario();
  }

  mesSiguiente(): void {
    this.mesActual = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth() + 1, 1);
    this.generarCalendario();
  }

  seleccionarDia(dia: DiaCalendario): void {
    if (!dia.esMesActual) return;
    this.diaSelec = dia.fecha;
    this.citasDiaSeleccionado = dia.citas;
    this.diaSeleccionado.emit(dia.fecha);
  }

  private generarCalendario(): void {
    const anio = this.mesActual.getFullYear();
    const mes = this.mesActual.getMonth();
    const hoy = new Date();

    const primerDia = new Date(anio, mes, 1);
    const ultimoDia = new Date(anio, mes + 1, 0);
    const diaSemanaInicio = primerDia.getDay();

    this.dias = [];

    for (let i = 0; i < diaSemanaInicio; i++) {
      const fecha = new Date(anio, mes, -diaSemanaInicio + i + 1);
      this.dias.push({
        numero: fecha.getDate(),
        fecha,
        esMesActual: false,
        esHoy: false,
        citas: [],
      });
    }

    for (let d = 1; d <= ultimoDia.getDate(); d++) {
      const fecha = new Date(anio, mes, d);
      const citasDelDia = this._citas.filter(
        (c) => new Date(c.fecha).toDateString() === fecha.toDateString(),
      );
      this.dias.push({
        numero: d,
        fecha,
        esMesActual: true,
        esHoy: fecha.toDateString() === hoy.toDateString(),
        citas: citasDelDia,
      });
    }
  }
}
