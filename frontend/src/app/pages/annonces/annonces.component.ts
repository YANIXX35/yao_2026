import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AnnonceService } from '../../core/services/annonce.service';
import { Annonce } from '../../core/models/annonce.model';

@Component({
  selector: 'app-annonces',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styles: [`
    .card { background:#fff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;text-decoration:none;display:block;transition:transform .25s; }
    .card:hover { transform:translateY(-4px); }
  `],
  template: `
    <div style="max-width:1200px;margin:40px auto;padding:0 20px;">
      <h1>Annonces disponibles</h1>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:20px;margin-top:24px;">
        @for (a of annonces(); track a.id) {
          <a [routerLink]="['/annonces', a.id]" class="card">
            <div style="height:160px;background:#f0fdf4;display:flex;align-items:center;justify-content:center;font-size:3rem;">
              {{ a.categorie?.icone ?? '🌿' }}
            </div>
            <div style="padding:14px;">
              <div style="font-weight:700;color:#0f172a;margin-bottom:4px;">{{ a.titre }}</div>
              <div style="font-size:.8rem;color:#64748b;">{{ a.adresse_collecte }}</div>
              <div style="margin-top:10px;font-weight:800;color:#16a34a;">
                {{ a.type_offre === 'don' ? 'Gratuit' : (a.prix + ' FCFA') }}
              </div>
            </div>
          </a>
        }
      </div>
      @if (loading()) {
        <div style="text-align:center;padding:60px;color:#64748b;">Chargement...</div>
      }
    </div>
  `
})
export class AnnoncesComponent implements OnInit {
  annonces = signal<Annonce[]>([]);
  loading  = signal(true);

  constructor(private annonceService: AnnonceService) {}

  ngOnInit() {
    this.annonceService.getAll().subscribe({
      next: res => { this.annonces.set(res.data); this.loading.set(false); },
      error: ()  => this.loading.set(false)
    });
  }
}
