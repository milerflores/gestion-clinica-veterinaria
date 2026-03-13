import { Routes } from '@angular/router';

export const historialMedicoRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./historial-medico.component').then((m) => m.HistorialMedicoComponent),
  },
];
