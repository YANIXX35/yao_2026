import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AnnonceService } from '../../core/services/annonce.service';
import { Annonce } from '../../core/models/annonce.model';

@Component({
  selector: 'app-annonce-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div style="max-width:800px;margin:40px auto;padding:0 20px;">
      <a routerLink="/annonces" style="color:#16a34a;font-weight:700;text-decoration:none;font-size:.875rem;">← Retour aux annonces</a>
      @if (annonce()) {
        <div style="background:#fff;border-radius:20px;border:1px solid #e2e8f0;margin-top:20px;overflow:hidden;">
          <div style="height:240px;background:#f0fdf4;display:flex;align-items:center;justify-content:center;font-size:5rem;">
            {{ annonce()!.categorie?.icone ?? '🌿' }}
          </div>
          <div style="padding:28px;">
            <h1 style="font-size:1.6rem;font-weight:800;margin-bottom:8px;">{{ annonce()!.titre }}</h1>
            <p style="color:#64748b;line-height:1.7;margin-bottom:16px;">{{ annonce()!.description }}</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;">
              <span style="background:#f0fdf4;color:#15803d;padding:5px 14px;border-radius:50px;font-size:.78rem;font-weight:700;">
                {{ annonce()!.quantite }} {{ annonce()!.unite }}
              </span>
              <span style="background:#f1f5f9;color:#475569;padding:5px 14px;border-radius:50px;font-size:.78rem;font-weight:700;">
                📍 {{ annonce()!.adresse_collecte }}
              </span>
            </div>
            <div style="font-size:1.5rem;font-weight:900;color:#0f172a;">
              {{ annonce()!.type_offre === 'don' ? 'Gratuit' : (annonce()!.prix + ' FCFA') }}
            </div>
          </div>
        </div>
      } @else if (loading()) {
        <div style="text-align:center;padding:60px;color:#64748b;">Chargement...</div>
      }
    </div>
  `
})
export class AnnonceDetailComponent implements OnInit {
  annonce = signal<Annonce | null>(null);
  loading = signal(true);

  constructor(private route: ActivatedRoute, private annonceService: AnnonceService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.annonceService.getOne(id).subscribe({
      next: a => { this.annonce.set(a); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}
