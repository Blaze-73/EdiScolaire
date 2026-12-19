# Ecolic

**Partenaire de l'enseignant(e) et de l'école.**

Structure pédagogique indépendante : livrets de soutien scolaire, documents
d'exploitation, fiches de leçons et formations, **exclusivement en français**, du
préscolaire au lycée.

> Site vitrine + catalogue, en français, prêt à recevoir les PDF réels.
> Le parcours de commande passe volontairement par WhatsApp / e-mail (phase de lancement) :
> aucun paiement en ligne, aucun compte utilisateur pour l'instant.

## Stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript
- Tailwind CSS v4 (tokens dans `app/globals.css`)
- Framer Motion (animations, respect de `prefers-reduced-motion`)
- Contenu typé dans `content/`, remplaçable par un CMS / Supabase plus tard

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## Structure

```
app/
  page.tsx                 accueil
  librairie/               livrets de soutien scolaire (achat à l'unité)
  cours/                   documents d'exploitation
  fiches/                  fiches de leçons, posters et cartes (extraits gratuits)
  formation/               programme de formation (2 parcours, 14 modules)
  conseil/                 conseil & accompagnement pédagogique
  abonnement/              tarifs + comparatif
  ecoles/                  offre établissement + devis
  demande/                 commande sur mesure
  notre-approche/ a-propos/ faq/ contact/
  cgv/ mentions-legales/ confidentialite/
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx
components/
  ui/                      boutons, titres de section
  home/                    sections de la page d'accueil
  forms/                   formulaire de contact / devis (WhatsApp)
  navbar.tsx footer.tsx hero.tsx book-cover.tsx resource-card.tsx
content/
  resources.ts             catalogue (démonstration, à remplacer par les PDF réels)
  taxonomy.ts              cycles, domaines du français, pôles
  faq.ts
lib/
  site.ts                  coordonnées, navigation, tarifs
  catalogue.ts             filtres et helpers
  seo.ts                   JSON-LD
```

## Le contenu suit le document de cadrage

Les textes de positionnement viennent du document **« NOM SITE »** fourni par le client :

- « Le parascolaire : au cœur de notre mission »
- « Nous sommes à vos côtés. Nous sommes à votre écoute. »
- Les deux axes : enrichissement du dispositif didactique · accompagnement
  pédagogique et formation.
- Les quatre pôles (fiches de leçons · documents d'exploitation · librairie ·
  formation) et le cinquième espace (conseil & accompagnement).
- Le programme de formation : parcours 1 « Accompagner l'enfant » (9 modules),
  parcours 2 « Animer la leçon » (5 modules).

## À personnaliser avant mise en ligne

1. **Domaine** : `lib/site.ts` → `url` (utilisé par le sitemap, les OG et les canoniques).
2. **Tarifs** : `lib/site.ts` → `pricing` (350 DH enseignant-parent / 600 DH école, annuel).
3. **Catalogue** : remplacer `content/resources.ts` par les vrais titres et métadonnées
   quand les PDF arrivent ; ajouter `file` (URL Supabase) le moment venu.
4. **Pages légales** : `app/cgv`, `app/mentions-legales`, `app/confidentialite`
   sont des modèles à faire relire avant publication.

Coordonnées actuelles : `+212 621 01 09 78` (`lib/site.ts`).

## Règles de style

- Ne jamais utiliser l'icône `Sparkles` de lucide-react (ni aucun dessin d'étincelles).
- Ne jamais écrire de tiret cadratin (tiret long).

## Accessibilité & SEO

- Navigation clavier, `skip link`, `aria-current`, `aria-expanded`, focus visible.
- Contrastes validés sur les paires encre/crème/safran.
- `prefers-reduced-motion` respecté dans les animations.
- Métadonnées par page, canonical, Open Graph + image générée, `sitemap.xml`,
  `robots.txt`, JSON-LD (`EducationalOrganization`, `WebSite`, `Product`,
  `LearningResource`, `BreadcrumbList`).

## Prochaines étapes (fullstack, plus tard)

1. Supabase : `profiles`, `schools`, `resources`, `orders`, `subscriptions`,
   `entitlements`, `requests`, `downloads_log` + RLS.
2. Auth enseignant / école, plusieurs enseignants par établissement.
3. Stockage privé + URLs signées + filigrane nominatif sur les PDF.
4. Paiement (CMI / Stripe) et facturation ; en attendant : virement + activation manuelle.
5. Espace membre réel (bibliothèque, téléchargements, demandes, factures) et back-office.
