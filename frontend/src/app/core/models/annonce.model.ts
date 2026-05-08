export interface Categorie {
  id: number;
  nom: string;
  icone: string;
  annonces_count?: number;
}

export interface Photo {
  id: number;
  url: string;
  principale: boolean;
}

export interface Annonce {
  id: number;
  titre: string;
  description: string;
  type_offre: 'vente' | 'don' | 'alimentation_animale' | 'transformation';
  statut: 'disponible' | 'reservé' | 'expiré' | 'supprimé';
  categorie_id: number;
  categorie?: Categorie;
  quantite: number;
  unite: string;
  prix: number;
  adresse_collecte: string;
  date_expiration?: string;
  vues: number;
  user?: any;
  photo_principale?: Photo;
  photos?: Photo[];
  created_at: string;
}

export interface AnnoncePaginated {
  data: Annonce[];
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
}
