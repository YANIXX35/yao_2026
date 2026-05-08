import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Annonce, AnnoncePaginated } from '../models/annonce.model';

interface AnnonceFilters {
  categorie?: number;
  type?: string;
  q?: string;
  page?: number;
}

@Injectable({ providedIn: 'root' })
export class AnnonceService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll(filters: AnnonceFilters = {}) {
    let params = new HttpParams();
    if (filters.categorie) params = params.set('categorie', filters.categorie);
    if (filters.type)      params = params.set('type', filters.type);
    if (filters.q)         params = params.set('q', filters.q);
    if (filters.page)      params = params.set('page', filters.page);

    return this.http.get<AnnoncePaginated>(`${this.api}/annonces`, { params });
  }

  getOne(id: number) {
    return this.http.get<Annonce>(`${this.api}/annonces/${id}`);
  }

  create(data: Partial<Annonce>) {
    return this.http.post<Annonce>(`${this.api}/annonces`, data);
  }

  update(id: number, data: Partial<Annonce>) {
    return this.http.put<Annonce>(`${this.api}/annonces/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/annonces/${id}`);
  }
}
