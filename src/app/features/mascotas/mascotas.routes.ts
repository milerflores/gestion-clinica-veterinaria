import { Routes } from '@angular/router';

export const mascotasRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./mascotas.component').then((m) => m.MascotasComponent),
  },
];
