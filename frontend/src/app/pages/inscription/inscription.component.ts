import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f1f5f9;padding:20px;">
      <div style="background:#fff;border-radius:20px;padding:40px;width:100%;max-width:440px;box-shadow:0 4px 24px rgba(0,0,0,.08);">
        <h2 style="font-size:1.6rem;font-weight:800;margin-bottom:6px;">Créer un compte</h2>
        <p style="color:#64748b;margin-bottom:24px;">Rejoignez AntiGaspiCI gratuitement</p>

        @if (error()) {
          <div style="background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;border-radius:10px;padding:10px 14px;margin-bottom:16px;font-size:.85rem;">
            {{ error() }}
          </div>
        }

        <form (ngSubmit)="submit()">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:12px;">
            <input [(ngModel)]="form.prenom" name="prenom" placeholder="Prénom" required
              style="padding:12px 16px;border:1.5px solid #e2e8f0;border-radius:50px;font-size:.9rem;outline:none;">
            <input [(ngModel)]="form.nom" name="nom" placeholder="Nom" required
              style="padding:12px 16px;border:1.5px solid #e2e8f0;border-radius:50px;font-size:.9rem;outline:none;">
          </div>
          <div style="margin-bottom:12px;">
            <input [(ngModel)]="form.email" name="email" type="email" placeholder="E-mail" required
              style="width:100%;padding:12px 16px;border:1.5px solid #e2e8f0;border-radius:50px;font-size:.9rem;outline:none;box-sizing:border-box;">
          </div>
          <div style="margin-bottom:12px;">
            <input [(ngModel)]="form.password" name="password" type="password" placeholder="Mot de passe (min. 8 car.)" required
              style="width:100%;padding:12px 16px;border:1.5px solid #e2e8f0;border-radius:50px;font-size:.9rem;outline:none;box-sizing:border-box;">
          </div>
          <div style="margin-bottom:16px;">
            <input [(ngModel)]="form.password_confirmation" name="password_confirmation" type="password" placeholder="Confirmer le mot de passe" required
              style="width:100%;padding:12px 16px;border:1.5px solid #e2e8f0;border-radius:50px;font-size:.9rem;outline:none;box-sizing:border-box;">
          </div>
          <div style="display:flex;gap:20px;margin-bottom:20px;">
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:.85rem;font-weight:600;">
              <input type="radio" [(ngModel)]="form.role" name="role" value="acheteur"> Acheteur
            </label>
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:.85rem;font-weight:600;">
              <input type="radio" [(ngModel)]="form.role" name="role" value="fournisseur"> Fournisseur
            </label>
          </div>
          <button type="submit" [disabled]="loading()"
            style="width:100%;background:#0a0a0a;color:#fff;border:none;padding:13px;border-radius:50px;font-size:.95rem;font-weight:700;cursor:pointer;">
            {{ loading() ? 'Création...' : 'Créer mon compte' }}
          </button>
        </form>
        <p style="text-align:center;margin-top:20px;font-size:.84rem;color:#64748b;">
          Déjà membre ? <a routerLink="/connexion" style="color:#16a34a;font-weight:600;">Se connecter</a>
        </p>
      </div>
    </div>
  `
})
export class InscriptionComponent {
  form = { prenom: '', nom: '', email: '', password: '', password_confirmation: '', role: 'acheteur' as 'acheteur' | 'fournisseur' };
  error   = signal('');
  loading = signal(false);

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error.set('');
    this.loading.set(true);
    this.auth.register(this.form).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        const msgs = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : (err.error?.message ?? 'Erreur lors de l\'inscription.');
        this.error.set(msgs as string);
        this.loading.set(false);
      }
    });
  }
}
