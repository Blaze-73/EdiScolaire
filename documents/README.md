# PDF à mettre en ligne

Le dépôt GitHub est public : les PDF payants ne doivent pas y être commités
(`.gitignore` ignore `documents/*.pdf`).

1. Posez ici chaque PDF, nommé avec le slug de la ressource :
   `sujet-plan-developpement-1re-bac.pdf`, `lettre-a-lecture-du-code-niveau-1.pdf`…
2. Envoyez-les vers le bucket privé « ressources » :

   ```
   SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-documents.mjs
   ```

   La clé se trouve dans Supabase → Project Settings → API (service_role).
   Le script range le fichier dans `fiches/`, `livrets/`, `cours/` ou
   `formations/` selon le type de la ressource.
3. Rien d'autre : la page de lecture `/espace/lire/<slug>` sert le fichier
   aux abonnés actifs.
