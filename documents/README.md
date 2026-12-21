# PDF à mettre en ligne

Le dépôt GitHub est public : les PDF payants ne doivent pas y être commités
(`.gitignore` ignore `documents/*.pdf`).

## Les documents du catalogue

Le catalogue vit dans la table `documents` de Supabase. La page
`/admin/documents` permet de :

- créer un document (titre, type, cycle, domaine, niveau, résumé, pages, prix,
  couleur de couverture, date, accès abonnés ou offert) ;
- modifier ces informations à tout moment ;
- envoyer, remplacer ou retirer son PDF ;
- supprimer le document et son PDF.

Une fois exécutée, la migration `supabase/migrations/0006_documents.sql` crée la
table et recopie les deux documents déjà envoyés. Tant qu'elle n'est pas
exécutée, le site lit le catalogue du code (rien ne casse) mais
l'enregistrement échoue.

Les couvertures d'exemple ont été retirées : le site dessine la couverture à
partir du titre, du cycle et du niveau. Quatre exemples réels (fiche
enseignant, fiche élève, document d'exploitation, formation) sont affichés en
aperçu sur l'accueil (`public/images/pages/`), tirés de « APERCU SITE.docx ».

## Aperçus publics

Les visiteurs sans abonnement voient seulement la première page d'une fiche et
les quatre premières pages du livret 3 :

- `public/pdf/apercu/<slug>.pdf` : première page de chaque fiche (celle-ci est
  publique, sans la suite) ;
- `public/pdf/livret-3-lecture-7-ans-apercu.pdf` : les 4 premières pages du
  livret 3 ; le fichier complet est dans `private/` et n'est servi qu'aux
  abonnés actifs par `/api/livret`.

Quand un nouveau PDF est envoyé dans Supabase, créer aussi son aperçu d'une
page dans `public/pdf/apercu/<slug>.pdf` (première page seulement).

## Envoyer un PDF

1. Posez ici le fichier, nommé avec le slug du document :
   `sujet-plan-developpement-1re-bac.pdf`… Ce dossier sert de copie de travail.
2. Le plus simple : ouvrez `/admin/documents`, choisissez la fiche, puis
   « Modifier » et sélectionnez le PDF. Le fichier part dans le bucket privé
   « ressources », sans clé à manipuler.

   Le bucket et ses règles demandent `supabase/migrations/0005_storage_admin.sql`
   exécuté une fois dans Supabase → SQL Editor.
3. Autre solution, en ligne de commande (envoi de tout le dossier) :

   ```
   SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-documents.mjs
   ```

   La clé se trouve dans Supabase → Project Settings → API (service_role).
   Le script range le fichier dans `fiches/`, `livrets/`, `cours/` ou
   `formations/` selon le type du document.
4. Rien d'autre : la page de lecture `/espace/lire/<slug>` sert le fichier
   aux abonnés actifs.
