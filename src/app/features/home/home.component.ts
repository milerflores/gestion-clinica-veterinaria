import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Servicio {
  icono: string;
  titulo: string;
  descripcion: string;
}

interface Paso {
  numero: string;
  titulo: string;
  descripcion: string;
}

interface Testimonio {
  nombre: string;
  mascota: string;
  texto: string;
  estrellas: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  servicios: Servicio[] = [
    {
      icono: '🩺',
      titulo: 'Consulta General',
      descripcion: 'Evaluación completa del estado de salud de tu mascota.',
    },
    {
      icono: '💉',
      titulo: 'Vacunación',
      descripcion: 'Plan de vacunación personalizado para cada etapa de vida.',
    },
    {
      icono: '🔬',
      titulo: 'Laboratorio',
      descripcion: 'Análisis clínicos y diagnóstico por imágenes.',
    },
    {
      icono: '🏥',
      titulo: 'Cirugía',
      descripcion: 'Procedimientos quirúrgicos con equipamiento moderno.',
    },
    {
      icono: '🛁',
      titulo: 'Estética',
      descripcion: 'Baño, corte y cuidado del pelaje de tu mascota.',
    },
    {
      icono: '🚑',
      titulo: 'Urgencias',
      descripcion: 'Atención de emergencias las 24 horas del día.',
    },
  ];

  pasos: Paso[] = [
    {
      numero: '01',
      titulo: 'Regístrate',
      descripcion: 'Crea tu cuenta y registra los datos de tu mascota.',
    },
    {
      numero: '02',
      titulo: 'Agenda tu cita',
      descripcion: 'Selecciona el servicio, fecha y veterinario de tu preferencia.',
    },
    {
      numero: '03',
      titulo: 'Recibe atención',
      descripcion: 'Visítanos y recibe atención personalizada para tu mascota.',
    },
    {
      numero: '04',
      titulo: 'Consulta el historial',
      descripcion: 'Accede al historial médico completo desde tu cuenta.',
    },
  ];

  testimonios: Testimonio[] = [
    {
      nombre: 'Carlos Torres',
      mascota: 'Dueño de Max 🐶',
      texto: 'Excelente atención. El Dr. Ramírez fue muy amable y profesional con mi golden.',
      estrellas: 5,
    },
    {
      nombre: 'Ana Pérez',
      mascota: 'Dueña de Luna 🐱',
      texto: 'Me encanta poder ver el historial médico de Luna desde la app. Muy práctico.',
      estrellas: 5,
    },
    {
      nombre: 'Luis Gómez',
      mascota: 'Dueño de Rocky 🐶',
      texto: 'Agendé la cita en minutos y el recordatorio llegó puntual. Muy recomendable.',
      estrellas: 4,
    },
  ];

  getEstrellas(n: number): string[] {
    return Array(n).fill('⭐');
  }
}
