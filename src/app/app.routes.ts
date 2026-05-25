import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login) 
  },
  {
    path: 'portal',
    loadComponent: () => import('./features/portal/portal').then(m => m.Portal),
    children: [
      {
        path: '',
        // Corrigido para a raiz de portal, onde o seu arquivo inicio.ts realmente está
        loadComponent: () => import('./features/portal/inicio').then(m => m.Inicio)
      },
      {
        path: 'postos',
        // Corrigido para a raiz de postos, onde o seu arquivo postos.ts realmente está
        loadComponent: () => import('./features/postos/postos').then(m => m.Postos)
      }
    ]
  }
];