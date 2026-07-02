import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/demandes', pathMatch: 'full' },

  // ── Demandes (DE_DEBPREV) ───────────────────
  {
    path: 'demandes',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/demandes/list/demandes-list.component').then(m => m.DemandesListComponent)
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./features/demandes/form/demandes-form.component').then(m => m.DemandesFormComponent)
      },
      {
        path: ':anneePret/:numeroPret/:numeroDemande/edit',
        loadComponent: () =>
          import('./features/demandes/form/demandes-form.component').then(m => m.DemandesFormComponent)
      },
      {
        path: ':anneePret/:numeroPret/:numeroDemande/validate',
        loadComponent: () =>
          import('./features/demandes/validate/demandes-validate.component').then(m => m.DemandesValidateComponent)
      }
    ]
  },

  // ── Avis de Débit (DE_DEBREEL) ──────────────
  {
    path: 'avis',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/avis/list/avis-list.component').then(m => m.AvisListComponent)
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./features/avis/form/avis-form.component').then(m => m.AvisFormComponent)
      },
      {
        path: ':anneePret/:numeroPret/:numeroAvisDebit/edit',
        loadComponent: () =>
          import('./features/avis/form/avis-form.component').then(m => m.AvisFormComponent)
      },
      {
        path: ':anneePret/:numeroPret/:numeroAvisDebit/validate',
        loadComponent: () =>
          import('./features/avis/validate/avis-validate.component').then(m => m.AvisValidateComponent)
      }
    ]
  },

  // ── Fallback ────────────────────────────────
  { path: '**', redirectTo: '/demandes' }
];
