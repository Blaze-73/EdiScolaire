# PDF à mettre en ligne

Le dépôt GitHub est public : les PDF payants ne doivent pas y être commités
(`.gitignore` ignore `documents/*.pdf`).

1. Posez ici chaque PDF, nommé avec le slug de la ressource :
   `sujet-plan-developpement-1re-bac.pdf`, `lettre-a-lecture-du-code-niveau-1.pdf`…
   Ce dossier sert de copie de travail : les fichiers restent hors du dépôt.
2. Le plus simple : ouvrez `/admin/documents` sur le site, choisissez la ressource,
   sélectionnez le fichier puis « Envoyer ». Le PDF part dans le bucket privé
   « ressources », sans clé à manipuler.

   Ce dépôt de fichiers demande le fichier `supabase/migrations/0005_storage_admin.sql`
   exécuté une fois dans Supabase → SQL Editor.
3. Autre solution, en ligne de commande (envoi de tout le dossier) :

   ```
   SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-documents.mjs
   ```

   La clé se trouve dans Supabase → Project Settings → API (service_role).
   Le script range le fichier dans `fiches/`, `livrets/`, `cours/` ou
   `formations/` selon le type de la ressource.
4. Rien d'autre : la page de lecture `/espace/lire/<slug>` sert le fichier
   aux abonnés actifs.
