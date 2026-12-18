# BOMBAA Frontend

Application React + TypeScript pour le back-office (admin) et le frontoffice (client) de BOMBAA.

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`.

## Structure

```
src/
  shared/          # Code commun (API, auth, types, UI, store)
  admin/           # Back-office (gestionnaire)
  customer/        # Frontoffice (site client public)
```

## Variables d'environnement

Copier `.env.example` vers `.env` et adapter si nécessaire.
