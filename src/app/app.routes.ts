import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { PublicLayoutComponent } from './layout/public-layout/public-layout.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'auth',
        loadChildren: () => import('./features/auth/auth.routes').then((m) => m.authRoutes),
      },
    ],
  },

  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard, adminGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'propietarios',
        loadChildren: () =>
          import('./features/propietarios/propietarios.routes').then((m) => m.propietariosRoutes),
      },
      {
        path: 'mascotas',
        loadChildren: () =>
          import('./features/mascotas/mascotas.routes').then((m) => m.mascotasRoutes),
      },
      {
        path: 'citas',
        loadChildren: () => import('./features/citas/citas.routes').then((m) => m.citasRoutes),
      },
      {
        path: 'historial',
        loadChildren: () =>
          import('./features/historial-medico/historial-medico.routes').then(
            (m) => m.historialMedicoRoutes,
          ),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  { path: '**', redirectTo: '' },
];
