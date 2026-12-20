# Hurûf Paris

Le code de la boutique [huruf-paris.fr](https://www.huruf-paris.fr) : tableaux de calligraphie arabe encadrés, et affiches.

## Avec quoi

Next.js 15 (App Router), React 19 et TypeScript. Une seule feuille de style : `styles/globals.css`.
Paiement par Stripe, mails par Resend, hébergement chez Vercel.

## En local

```bash
npm install
cp .env.example .env.local   # puis remplir les clés
npm run dev
```

Le site est alors sur [http://localhost:3000](http://localhost:3000).

## Où est quoi

- `data/` : le catalogue, les prix, les textes des fiches, les pays de livraison
- `lib/aov.ts` : les remises. `lib/dates.ts` : les délais et les dates
- `app/api/` : le paiement, les mails de commande, le formulaire de contact
- `scripts/stripe-images.mjs` : les images de la page de paiement, à relancer après un nouvel article

© Hurûf Paris, tous droits réservés.
