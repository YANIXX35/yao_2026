export interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: 'fournisseur' | 'acheteur' | 'admin';
  statut: 'actif' | 'suspendu';
  telephone?: string;
  nom_structure?: string;
  type_structure?: string;
  created_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  password_confirmation: string;
  role: 'fournisseur' | 'acheteur';
  telephone?: string;
}
