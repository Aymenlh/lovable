# Déploiement BIAT Privilèges sur OVH Mutualisé

## Architecture

```
votre-site.com/
├── index.html          ← Build React (npm run build → dist/)
├── assets/             ← CSS/JS compilés
├── .htaccess           ← Réécriture SPA + HTTPS
└── backend/
    ├── config.php      ← Configuration DB + JWT
    ├── auth.php        ← Fonctions d'authentification JWT
    ├── migrate.php     ← Script de migration des tables
    ├── .htaccess       ← Protection + routage API
    └── api/
        ├── router.php
        ├── auth-login.php
        ├── auth-me.php
        ├── client-requests.php
        ├── site-content.php
        ├── chat.php
        └── create-admin.php
```

## Étapes de déploiement

### 1. Configurer la base de données

Éditez `backend/config.php` :
- `DB_HOST` → Serveur MySQL OVH (souvent `xxx.mysql.db`)
- `DB_NAME` → Nom de votre base
- `DB_USER` → Utilisateur MySQL
- `DB_PASS` → Mot de passe
- `JWT_SECRET` → Générez une clé aléatoire de 64 caractères

### 2. Upload des fichiers backend

Uploadez le dossier `backend/` à la racine de votre hébergement via FTP.

### 3. Exécuter les migrations

```bash
# Via SSH (si disponible) :
php backend/migrate.php

# Ou via navigateur (temporaire, supprimer après) :
# https://votre-site.com/backend/migrate.php
```

### 4. Créer le premier admin

```bash
curl -X POST https://votre-site.com/backend/api/create-admin \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@biat.com.tn", "password": "VotreMotDePasse"}'
```

### 5. Build et upload du frontend

```bash
# Configurez l'URL de l'API dans .env :
echo "VITE_API_URL=https://votre-site.com/backend/api" > .env.production

# Build :
npm run build

# Uploadez le contenu de dist/ à la racine de l'hébergement
```

### 6. Vérifier le .htaccess

Le fichier `public/.htaccess` sera copié dans `dist/` lors du build.
Décommentez la ligne PHP 8.1 adaptée à votre offre OVH.

## Tables MySQL (préfixe biatpriv_)

| Table | Description |
|-------|-------------|
| `biatpriv_users` | Utilisateurs (admin) |
| `biatpriv_user_roles` | Rôles (admin/user) |
| `biatpriv_client_requests` | Demandes d'ouverture de compte |
| `biatpriv_site_content` | Contenu éditable des sections |

## Variables d'environnement frontend

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | URL de base de l'API PHP (ex: `https://votre-site.com/backend/api`) |
