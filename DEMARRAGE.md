# AntiGaspiCI — Guide de démarrage

## Structure du projet

```
antigaspi-deploy/
├── backend/          ← API Laravel (PHP)
├── frontend/         ← Application Angular (TypeScript)
├── docker-compose.yml
└── nginx.conf
```

---

## EN LOCAL (développement)

### 1. Démarrer le backend Laravel

```bash
cd backend
cp .env.example .env        # configurer la base de données locale
php artisan key:generate
php artisan migrate --seed
php artisan serve           # démarre sur http://localhost:8000
```

### 2. Démarrer le frontend Angular

```bash
cd frontend
npm install
ng serve                    # démarre sur http://localhost:4200
```

L'Angular appelle automatiquement `http://localhost:8000/api` (défini dans `src/environments/environment.ts`).

---

## AVEC DOCKER (tout en une commande)

```bash
# 1. Générer une clé Laravel
cd backend && php artisan key:generate --show
# Copier la clé générée

# 2. Créer le .env à la racine
echo "APP_KEY=base64:LA_CLE_GENEREE" > ../.env

# 3. Builder le frontend d'abord
cd ../frontend && ng build

# 4. Lancer tout
cd .. && docker-compose up --build
```

- Frontend Angular : http://localhost:4200
- Backend Laravel API : http://localhost:8000
- API exemple : http://localhost:8000/api/annonces

---

## EN PRODUCTION (déploiement)

### Option A — Hébergement classique (InfinityFree, o2switch...)

**Backend Laravel :**
1. Uploader le dossier `backend/` sur le serveur (FTP/cPanel)
2. Remplir `backend/.env.production` avec les vraies valeurs de la BDD
3. Renommer en `.env` sur le serveur
4. `php artisan migrate --force` via SSH ou phpMyAdmin

**Frontend Angular :**
1. Modifier `frontend/src/environments/environment.prod.ts` → mettre l'URL réelle du backend
2. `ng build` → génère `frontend/dist/frontend/browser/`
3. Uploader ce dossier sur ton hébergeur frontend (Vercel/Netlify/Github Pages)

### Option B — VPS avec Docker

```bash
git clone TON_REPO
cd antigaspi-deploy
# Configurer les variables d'environnement
docker-compose up -d --build
```

---

## Routes API disponibles

| Méthode | URL | Auth | Description |
|---------|-----|------|-------------|
| POST | /api/login | Non | Connexion |
| POST | /api/register | Non | Inscription |
| POST | /api/logout | Oui | Déconnexion |
| GET | /api/user | Oui | Profil connecté |
| GET | /api/dashboard | Oui | Stats dashboard |
| GET | /api/annonces | Non | Liste annonces |
| GET | /api/annonces/{id} | Non | Détail annonce |
| POST | /api/annonces | Oui | Créer annonce |
| PUT | /api/annonces/{id} | Oui | Modifier annonce |
| DELETE | /api/annonces/{id} | Oui | Supprimer annonce |
| GET | /api/categories | Non | Liste catégories |

**Auth** : Header `Authorization: Bearer {token}` (token reçu à la connexion).
