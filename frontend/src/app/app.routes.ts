import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'AntiGaspiCI — Accueil'
  },
  {
    path: 'annonces',
    loadComponent: () => import('./pages/annonces/annonces.component').then(m => m.AnnoncesComponent),
    title: 'Annonces — AntiGaspiCI'
  },
  {
    path: 'annonces/:id',
    loadComponent: () => import('./pages/annonce-detail/annonce-detail.component').then(m => m.AnnonceDetailComponent),
    title: 'Annonce — AntiGaspiCI'
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion.component').then(m => m.ConnexionComponent),
    title: 'Connexion — AntiGaspiCI'
  },
  {
    path: 'inscription',
    loadComponent: () => import('./pages/inscription/inscription.component').then(m => m.InscriptionComponent),
    title: 'Inscription — AntiGaspiCI'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
    title: 'Dashboard — AntiGaspiCI'
  },
  { path: '**', redirectTo: 'home' }
];
