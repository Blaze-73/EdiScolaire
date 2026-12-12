/**
 * Envoie les PDF placés dans `documents/` vers le bucket privé « ressources ».
 *
 * Chaque fichier doit s'appeler exactement `<slug>.pdf`, avec le slug d'une
 * ressource de content/resources.ts. Le script choisit le dossier du bucket
 * selon le type de ressource (fiches/, livrets/, cours/, formations/), comme
 * le fait lib/content-access.ts.
 *
 * Usage (la clé service_role se trouve dans Supabase → Project Settings → API ;
 * elle ne doit jamais être mise dans le dépôt) :
 *
 *   SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-documents.mjs
 *
 * Ou, pour un seul fichier :
 *
 *   SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-documents.mjs documents/ma-fiche.pdf
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { resources } from "../content/resources.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://mmwicbpfiohwicbqvxbd.supabase.co";
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!key) {
  console.error("Il manque SUPABASE_SERVICE_ROLE_KEY. Exemple :");
  console.error("  SUPABASE_SERVICE_ROLE_KEY=... node scripts/upload-documents.mjs");
  process.exit(1);
}

const folders = { livret: "livrets", cours: "cours", fiche: "fiches", formation: "formations" };
const supabase = createClient(url, key, { auth: { persistSession: false } });

const folder = "documents";
const args = process.argv.slice(2);
const files = args.length
  ? args
  : (await readdir(folder)).filter((name) => name.toLowerCase().endsWith(".pdf")).map((name) => path.join(folder, name));

if (!files.length) {
  console.log(`Aucun PDF dans ${folder}/.`);
  process.exit(0);
}

let failed = 0;

for (const file of files) {
  const slug = path.basename(file, ".pdf");
  const resource = resources.find((item) => item.slug === slug);

  if (!resource) {
    console.error(`✗ ${file} : aucun document du catalogue ne porte le slug « ${slug} ».`);
    failed += 1;
    continue;
  }

  const target = resource.storagePath ?? `${folders[resource.kind]}/${slug}.pdf`;
  const body = await readFile(file);

  const { error } = await supabase.storage.from("ressources").upload(target, body, {
    contentType: "application/pdf",
    upsert: true,
  });

  if (error) {
    console.error(`✗ ${target} : ${error.message}`);
    failed += 1;
  } else {
    console.log(`✓ ${target} (${Math.round(body.byteLength / 1024)} Ko)`);
  }
}

process.exit(failed ? 1 : 0);
