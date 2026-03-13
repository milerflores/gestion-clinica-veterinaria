import { Routes } from '@angular/router';

export const citasRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./citas.component').then((m) => m.CitasComponent),
  },
];
