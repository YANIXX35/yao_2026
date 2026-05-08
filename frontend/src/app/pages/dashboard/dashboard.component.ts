import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div style="min-height:100vh;background:#f1f5f9;">
      <nav style="background:#0f172a;padding:0 28px;height:60px;display:flex;align-items:center;justify-content:space-between;">
        <a routerLink="/home" style="color:#4ade80;font-weight:800;font-size:1.1rem;text-decoration:none;">🌿 AntiGaspiCI</a>
        <button (click)="logout()" style="background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.15);padding:8px 18px;border-radius:50px;font-size:.8rem;cursor:pointer;">
          Déconnexion
        </button>
      </nav>
      <div style="max-width:900px;margin:40px auto;padding:0 20px;">
        <h1 style="font-size:1.8rem;font-weight:900;margin-bottom:6px;">
          Bonjour, {{ user()?.prenom ?? '...' }} 👋
        </h1>
        <p style="color:#64748b;margin-bottom:30px;">Rôle : {{ user()?.role }}</p>

        @if (stats()) {
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
            @for (stat of statsArray(); track stat.label) {
              <div style="background:#fff;border-radius:16px;padding:20px;border:1px solid #e2e8f0;box-shadow:0 1px 6px rgba(0,0,0,.04);">
                <div style="font-size:2rem;font-weight:900;color:#0f172a;">{{ stat.value }}</div>
                <div style="font-size:.75rem;color:#64748b;margin-top:4px;">{{ stat.label }}</div>
              </div>
            }
          </div>
        }

        <div style="margin-top:30px;display:flex;gap:12px;flex-wrap:wrap;">
          <a routerLink="/annonces"
             style="background:#16a34a;color:#fff;padding:11px 22px;border-radius:50px;text-decoration:none;font-weight:700;font-size:.87rem;">
            🔍 Voir les annonces
          </a>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  user       = signal<any>(null);
  stats      = signal<any>(null);
  statsArray = signal<{ label: string; value: number }[]>([]);

  constructor(private auth: AuthService, private http: HttpClient, private router: Router) {
    this.user = this.auth.currentUser;
  }

  ngOnInit() {
    if (!this.auth.isLoggedIn) { this.router.navigate(['/connexion']); return; }
    this.http.get<any>(`${environment.apiUrl}/dashboard`).subscribe({
      next: res => {
        this.stats.set(res.stats);
        this.statsArray.set(Object.entries(res.stats).map(([k, v]) => ({
          label: k.replace(/_/g, ' '),
          value: v as number
        })));
      }
    });
  }

  logout() { this.auth.logout(); }
}
