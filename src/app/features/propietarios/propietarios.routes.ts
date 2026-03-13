import { Routes } from '@angular/router';

export const propietariosRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./propietarios.component').then((m) => m.PropietariosComponent),
  },
];
