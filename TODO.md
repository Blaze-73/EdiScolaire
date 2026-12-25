# À faire — rappels

Liste des actions qui restent à faire côté propriétaire du site (mise à jour : 25 décembre 2026).
Coche chaque ligne quand c’est fait.

## 1. Base de données Supabase (obligatoire avant la mise en ligne)

- [ ] Ouvrir le tableau de bord Supabase → **SQL Editor**, puis exécuter, dans cet ordre :
  - [ ] `supabase/migrations/0012_fiches_lettres_sons.sql`
  - [ ] `supabase/migrations/0013_grant_is_admin.sql`
- Sans `0013`, les règles d’accès admin (dépôt de fichiers, lecture des PDF) échouent avec « permission denied for function is_admin ».

## 2. Réglages Supabase Auth

- [ ] **Site URL** = `https://ecolic.ma`
- [ ] **Redirect URLs** : ajouter `https://ecolic.ma/auth/callback`
- [ ] Vérifier la confirmation d’e-mail et le SMTP (envoi des e-mails de compte).

## 3. Domaine et hébergement

- [ ] Acheter / connecter le domaine `ecolic.ma`.
- [ ] Mettre `https://ecolic.ma` comme domaine principal (redirection de l’autre version, avec ou sans `www`).
- [ ] Vérifier que le certificat HTTPS est actif.

## 4. Google Search Console (dès que le domaine répond)

- [ ] Ajouter `ecolic.ma` dans Google Search Console et valider la propriété.
- [ ] Envoyer le sitemap : `https://ecolic.ma/sitemap.xml`.
- [ ] Vérifier la section « Pages » chaque semaine (pages indexées, erreurs).
- [ ] Créer une fiche Google Business Profile (activité locale, Asilah) si tu veux des recherches locales.

## 5. Tests à refaire à la main (non testés, faute de compte)

- [ ] Se connecter avec un compte admin → ouvrir `/admin` → créer un document, envoyer une couverture JPEG et un PDF.
- [ ] Se connecter avec un compte abonné → ouvrir un livret protégé et télécharger le PDF.
- [ ] Vérifier le parcours mot de passe oublié (réception de l’e-mail, lien, nouveau mot de passe).
- [ ] Sur téléphone : regarder la section « Notre accompagnement repose sur : » (textes agrandis le 25 décembre).

## 6. SEO — les vrais leviers qui restent

- [ ] Créer des pages par cycle et par domaine du français (12 à 16 pages), par exemple « fiches de français 5e année primaire Maroc ». Ce sont les requêtes que les enseignants tapent.
- [ ] Publier 1 à 2 articles utiles par mois (méthode, préparation de séance, programmation annuelle…).
- [ ] Montrer qui écrit : nom, rôle et expérience de l’auteur ou du consultant, avec une photo.
- [ ] Obtenir quelques liens externes : pages d’enseignants, groupes Facebook, annuaires scolaires, écoles partenaires.
- [ ] Plus tard : version arabe si le public cherche en arabe.

## 7. Contenus à fournir par le client

- [ ] Les vrais PDF (livrets, fiches, documents d’exploitation) — le catalogue est encore en partie des données de secours.
- [ ] Validation du logo.
- [ ] Relecture des pages légales (CGV, mentions, confidentialité) avant la mise en ligne.
