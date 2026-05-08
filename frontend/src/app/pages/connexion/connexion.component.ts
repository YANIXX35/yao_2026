import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f1f5f9;">
      <div style="background:#fff;border-radius:20px;padding:40px;width:100%;max-width:400px;box-shadow:0 4px 24px rgba(0,0,0,.08);">
        <h2 style="font-size:1.6rem;font-weight:800;margin-bottom:6px;">Bon retour !</h2>
        <p style="color:#64748b;margin-bottom:24px;">Connectez-vous à AntiGaspiCI</p>

        @if (error()) {
          <div style="background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;border-radius:10px;padding:10px 14px;margin-bottom:16px;font-size:.85rem;">
            {{ error() }}
          </div>
        }

        <form (ngSubmit)="submit()">
          <div style="margin-bottom:12px;">
            <input [(ngModel)]="email" name="email" type="email" placeholder="Adresse e-mail" required
              style="width:100%;padding:12px 16px;border:1.5px solid #e2e8f0;border-radius:50px;font-size:.9rem;outline:none;box-sizing:border-box;">
          </div>
          <div style="margin-bottom:20px;">
            <input [(ngModel)]="password" name="password" type="password" placeholder="Mot de passe" required
              style="width:100%;padding:12px 16px;border:1.5px solid #e2e8f0;border-radius:50px;font-size:.9rem;outline:none;box-sizing:border-box;">
          </div>
          <button type="submit" [disabled]="loading()"
            style="width:100%;background:#0a0a0a;color:#fff;border:none;padding:13px;border-radius:50px;font-size:.95rem;font-weight:700;cursor:pointer;">
            {{ loading() ? 'Connexion...' : 'Se connecter' }}
          </button>
        </form>

        <p style="text-align:center;margin-top:20px;font-size:.84rem;color:#64748b;">
          Pas encore membre ? <a routerLink="/inscription" style="color:#16a34a;font-weight:600;">S'inscrire</a>
        </p>
      </div>
    </div>
  `
})
export class ConnexionComponent {
  email    = '';
  password = '';
  error    = signal('');
  loading  = signal(false);

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error.set('');
    this.loading.set(true);
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        this.error.set(err.error?.message ?? 'Email ou mot de passe incorrect.');
        this.loading.set(false);
      }
    });
  }
}
