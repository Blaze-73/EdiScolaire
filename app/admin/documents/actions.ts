"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cycles, kinds } from "@/content/taxonomy";
import type { Cycle, ResourceKind } from "@/content/types";
import { getResource } from "@/lib/catalogue";
import { documentPath } from "@/lib/content-access";
import { slugify, titleFromFileName } from "@/lib/documents";
import { SUPABASE_URL } from "@/lib/supabase/env";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAccount } from "@/lib/supabase/session";

const BUCKET = "ressources";
const COVER_BUCKET = "couvertures";
/** Limite du bucket : 25 Mo. Un PDF de livret complet tient dessous. */
const MAX_BYTES = 25 * 1024 * 1024;
/** L'image de couverture est une petite page JPEG. */
const MAX_COVER_BYTES = 5 * 1024 * 1024;
/** Pages d'aperçu envoyées avec la couverture : page 1 + pages 2 à 5. */
const PREVIEW_PAGE_LIMIT = 5;

const KIND_IDS = Object.keys(kinds) as ResourceKind[];
const CYCLE_IDS = cycles.map((cycle) => cycle.id) as Cycle[];

const back = (params: string) => `/admin/documents?${params}`;
/** Arrête l'action et revient sur la liste avec le message d'erreur. */
function fail(message: string, slug?: string): never {
  redirect(back(`erreur=${encodeURIComponent(message)}${slug ? `&doc=${slug}` : ""}`));
}

type Values = {
  title: string;
  kind: ResourceKind;
  cycle: Cycle;
  niveau: string;
  summary: string;
};

/**
 * Les champs du formulaire, vérifiés un par un. Une valeur inconnue retombe sur
 * un défaut sûr : la page ne peut pas écrire n'importe quoi dans la table.
 */
function readValues(
  formData: FormData,
  previousNiveau?: string,
): { ok: true; values: Values } | { ok: false; error: string } {
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 3) return { ok: false, error: "Donnez un titre d’au moins 3 caractères." };

  const kindRaw = String(formData.get("kind") ?? "");
  const cycleRaw = String(formData.get("cycle") ?? "");

  if (!KIND_IDS.includes(kindRaw as ResourceKind)) {
    return { ok: false, error: "Choisissez un type de document." };
  }
  if (!CYCLE_IDS.includes(cycleRaw as Cycle)) {
    return { ok: false, error: "Choisissez un cycle." };
  }

  // Le niveau est facultatif : un document peut n’en avoir aucun.
  const cycle = cycleRaw as Cycle;
  const niveau = String(formData.get("niveau") ?? "").trim();
  const allowed = cycles.find((item) => item.id === cycle)?.levels ?? [];
  if (niveau && !allowed.includes(niveau) && niveau !== previousNiveau) {
    return { ok: false, error: "Choisissez un niveau du cycle, ou laissez le niveau vide." };
  }

  return {
    ok: true,
    values: {
      title,
      kind: kindRaw as ResourceKind,
      cycle,
      niveau,
      summary: String(formData.get("summary") ?? "").trim(),
    },
  };
}

function readFile(formData: FormData): File | null {
  const file = formData.get("file");
  return file instanceof File && file.size > 0 ? file : null;
}

function readCover(formData: FormData): File | null {
  const file = formData.get("cover");
  return file instanceof File && file.size > 0 ? file : null;
}

/** Contrôle le contenu du fichier, pas seulement son extension. */
async function isPdf(file: File) {
  const head = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  return String.fromCharCode(...head) === "%PDF-";
}

async function isJpeg(file: File) {
  const head = new Uint8Array(await file.slice(0, 3).arrayBuffer());
  return head.length === 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
}

/** Nombre de pages du PDF, envoyé par le sélecteur de couverture. */
function readPages(formData: FormData): number | null {
  const raw = formData.get("pages");
  if (raw === null || String(raw).trim() === "") return null;
  const pages = Number(raw);
  if (!Number.isInteger(pages) || pages < 1 || pages > 2000) return null;
  return pages;
}

function coverUrl(slug: string) {
  return `${SUPABASE_URL}/storage/v1/object/public/${COVER_BUCKET}/${slug}.jpg?v=${Date.now()}`;
}

/** Envoie l'image de couverture dans le bucket public et renvoie son adresse. */
async function saveCover(
  supabase: SupabaseClient,
  slug: string,
  formData: FormData,
): Promise<{ url: string } | { error: string } | null> {
  const cover = readCover(formData);
  if (!cover) return null;
  if (cover.size > MAX_COVER_BYTES) {
    return { error: "Image de couverture trop lourde : 5 Mo maximum." };
  }
  if (!(await isJpeg(cover))) {
    return { error: "L’image de couverture doit être un fichier JPEG." };
  }

  const { error } = await supabase.storage
    .from(COVER_BUCKET)
    .upload(`${slug}.jpg`, cover, { contentType: "image/jpeg", upsert: true });

  if (error) {
    console.error("upload cover:", error.message);
    return { error: `Couverture non envoyée : ${error.message}` };
  }
  return { url: coverUrl(slug) };
}

/**
 * Envoie les pages d'aperçu (2 à 5) dans le bucket public des couvertures.
 * Sans page envoyée, les anciennes pages d'aperçu du document sont retirées.
 */
async function savePreviewPages(
  supabase: SupabaseClient,
  slug: string,
  formData: FormData,
): Promise<{ ok: true } | { error: string }> {
  const items: { page: number; file: File }[] = [];
  for (let page = 2; page <= PREVIEW_PAGE_LIMIT; page++) {
    const raw = formData.get(`apercu-${page}`);
    if (!(raw instanceof File) || raw.size === 0) continue;
    if (raw.size > MAX_COVER_BYTES) {
      return { error: "Image d’aperçu trop lourde : 5 Mo maximum." };
    }
    if (!(await isJpeg(raw))) {
      return { error: "L’image d’aperçu doit être un fichier JPEG." };
    }
    items.push({ page, file: raw });
  }

  for (const item of items) {
    const { error } = await supabase.storage
      .from(COVER_BUCKET)
      .upload(`${slug}-p${item.page}.jpg`, item.file, {
        contentType: "image/jpeg",
        upsert: true,
      });
    if (error) {
      console.error("upload preview:", error.message);
      return { error: `Aperçu non envoyé : ${error.message}` };
    }
  }

  // Retire les pages d'aperçu qui ne font plus partie du document.
  const stale: string[] = [];
  for (let page = 2; page <= PREVIEW_PAGE_LIMIT; page++) {
    if (!items.some((item) => item.page === page)) stale.push(`${slug}-p${page}.jpg`);
  }
  if (stale.length) {
    const { error } = await supabase.storage.from(COVER_BUCKET).remove(stale);
    if (error) console.error("remove preview:", error.message);
  }
  return { ok: true };
}

/** Met à jour les pages publiques d'un document, tout de suite. */
function revalidateDocument(kind: ResourceKind, slug: string) {
  const base = `/${kind === "fiche" ? "fiches" : kind === "livret" ? "librairie" : kind}`;
  revalidatePath("/admin/documents");
  revalidatePath("/espace");
  revalidatePath("/espace/bibliotheque");
  revalidatePath("/espace/lire/" + slug);
  revalidatePath(base);
  // La page du document est pré-rendue : elle doit être refaite après un changement.
  revalidatePath(`${base}/${slug}`);
  revalidatePath("/sitemap.xml");
}

/**
 * L'autorisation réelle est la policy de la table et celle du bucket (0005,
 * 0006) : elles n'acceptent que le rôle 'admin'. Le contrôle ci-dessous évite
 * un appel inutile.
 */
async function requireAdmin() {
  const account = await getAccount();
  if (account?.profile.role !== "admin") redirect("/connexion?suite=/admin/documents");
  return account;
}

export async function createDocument(formData: FormData) {
  await requireAdmin();

  const parsed = readValues(formData);
  if (!parsed.ok) fail(parsed.error);
  const { values } = parsed;

  const slug = slugify(values.title);
  if (slug.length < 3) fail("Le titre ne donne pas une adresse valide. Ajoutez des mots.");

  const supabase = await getServerSupabase();
  if (!supabase) fail("Espace membre non configuré.");

  const { data: existing } = await supabase
    .from("documents")
    .select("slug")
    .eq("slug", slug)
    .maybeSingle();
  if (existing) {
    fail(`L’adresse « ${slug} » est déjà prise. Changez un mot du titre.`);
  }

  const file = readFile(formData);
  if (!file) fail("Choisissez un fichier PDF.");
  if (file.size > MAX_BYTES) fail("Fichier trop lourd : 25 Mo maximum.");
  if (!(await isPdf(file))) fail("Le fichier choisi n’est pas un PDF valide.");

  const pages = readPages(formData);
  const { error } = await supabase
    .from("documents")
    .insert({ slug, ...values, ...(pages !== null ? { pages } : {}) });
  if (error) {
    console.error("create document:", error.message);
    fail(`Création impossible : ${error.message}`);
  }

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(documentPath({ kind: values.kind, slug }), file, {
      contentType: "application/pdf",
      upsert: true,
    });
  if (uploadError) {
    console.error("upload document:", uploadError.message);
    // Pas de fiche sans PDF : on annule l'insertion.
    await supabase.from("documents").delete().eq("slug", slug);
    fail(`PDF non envoyé : ${uploadError.message}`);
  }

  const cover = await saveCover(supabase, slug, formData);
  if (cover && "error" in cover) fail(cover.error, slug);
  if (cover && "url" in cover) {
    const { error: coverError } = await supabase
      .from("documents")
      .update({ image: cover.url })
      .eq("slug", slug);
    if (coverError) {
      console.error("cover url:", coverError.message);
      fail(`Couverture non enregistrée : ${coverError.message}`, slug);
    }
    const preview = await savePreviewPages(supabase, slug, formData);
    if ("error" in preview) console.error("preview pages:", preview.error);
  }

  revalidateDocument(values.kind, slug);
  redirect(back(`cree=${slug}`));
}

export type ImportResult =
  | { ok: true; title: string; slug: string }
  | { ok: false; title: string; error: string };

/**
 * Crée un document depuis un seul PDF, sans quitter la page d'import en lot.
 * Le titre et l'adresse viennent du nom du fichier.
 */
export async function importDocument(formData: FormData): Promise<ImportResult> {
  const account = await getAccount();
  if (account?.profile.role !== "admin") {
    return { ok: false, title: "", error: "Session expirée. Reconnectez-vous." };
  }

  const file = readFile(formData);
  if (!file) return { ok: false, title: "", error: "Choisissez un fichier PDF." };

  const title = titleFromFileName(file.name);
  if (title.length < 3) {
    return {
      ok: false,
      title: file.name,
      error: "Le nom du fichier est trop court pour servir de titre.",
    };
  }

  const kindRaw = String(formData.get("kind") ?? "");
  const cycleRaw = String(formData.get("cycle") ?? "");
  if (!KIND_IDS.includes(kindRaw as ResourceKind)) {
    return { ok: false, title, error: "Choisissez un type de document." };
  }
  if (!CYCLE_IDS.includes(cycleRaw as Cycle)) {
    return { ok: false, title, error: "Choisissez un cycle." };
  }
  const kind = kindRaw as ResourceKind;
  const cycle = cycleRaw as Cycle;
  const niveau = String(formData.get("niveau") ?? "").trim();
  const allowed = cycles.find((item) => item.id === cycle)?.levels ?? [];
  if (niveau && !allowed.includes(niveau)) {
    return { ok: false, title, error: "Choisissez un niveau du cycle." };
  }

  if (file.size > MAX_BYTES) {
    return { ok: false, title, error: "Fichier trop lourd : 25 Mo maximum." };
  }
  if (!(await isPdf(file))) {
    return { ok: false, title, error: "Ce fichier n’est pas un PDF valide." };
  }

  const slug = slugify(title);
  if (slug.length < 3) {
    return {
      ok: false,
      title,
      error: "Le nom du fichier ne donne pas une adresse valide.",
    };
  }

  const supabase = await getServerSupabase();
  if (!supabase) return { ok: false, title, error: "Espace membre non configuré." };

  const { data: existing } = await supabase
    .from("documents")
    .select("slug")
    .eq("slug", slug)
    .maybeSingle();
  if (existing) {
    return { ok: false, title, error: `L’adresse « ${slug} » est déjà prise.` };
  }

  const pages = readPages(formData);
  const { error } = await supabase.from("documents").insert({
    slug,
    title,
    kind,
    cycle,
    niveau,
    ...(pages !== null ? { pages } : {}),
  });
  if (error) {
    console.error("import document:", error.message);
    return { ok: false, title, error: `Création impossible : ${error.message}` };
  }

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(documentPath({ kind, slug }), file, {
      contentType: "application/pdf",
      upsert: true,
    });
  if (uploadError) {
    console.error("upload document:", uploadError.message);
    // Pas de fiche sans PDF : on annule l'insertion.
    await supabase.from("documents").delete().eq("slug", slug);
    return { ok: false, title, error: `PDF non envoyé : ${uploadError.message}` };
  }

  // Couverture et pages d'aperçu tirées du PDF par le navigateur.
  const cover = await saveCover(supabase, slug, formData);
  if (cover && "error" in cover) {
    console.error("import cover:", cover.error);
  } else if (cover && "url" in cover) {
    const preview = await savePreviewPages(supabase, slug, formData);
    if ("error" in preview) console.error("import preview:", preview.error);
    const { error: coverError } = await supabase
      .from("documents")
      .update({ image: cover.url, updated_at: new Date().toISOString() })
      .eq("slug", slug);
    if (coverError) console.error("import cover url:", coverError.message);
  }

  revalidateDocument(kind, slug);
  return { ok: true, title, slug };
}

/**
 * Crée la couverture et l'aperçu d'un document déjà en ligne, depuis son PDF.
 * Sert aux documents envoyés sans image de couverture.
 */
export async function refreshPreview(formData: FormData): Promise<ImportResult> {
  const account = await getAccount();
  if (account?.profile.role !== "admin") {
    return { ok: false, title: "", error: "Session expirée. Reconnectez-vous." };
  }

  const slug = String(formData.get("slug") ?? "").trim();
  const resource = await getResource(slug);
  if (!resource) return { ok: false, title: slug, error: "Document inconnu." };

  const supabase = await getServerSupabase();
  if (!supabase) return { ok: false, title: resource.title, error: "Espace membre non configuré." };

  const cover = await saveCover(supabase, slug, formData);
  if (!cover) return { ok: false, title: resource.title, error: "Image de couverture manquante." };
  if ("error" in cover) return { ok: false, title: resource.title, error: cover.error };

  const preview = await savePreviewPages(supabase, slug, formData);
  if ("error" in preview) return { ok: false, title: resource.title, error: preview.error };

  const pages = readPages(formData);
  const { error } = await supabase
    .from("documents")
    .update({
      image: cover.url,
      ...(pages !== null ? { pages } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("slug", slug);
  if (error) {
    console.error("refresh preview:", error.message);
    return {
      ok: false,
      title: resource.title,
      error: `Couverture non enregistrée : ${error.message}`,
    };
  }

  revalidateDocument(resource.kind, slug);
  return { ok: true, title: resource.title, slug };
}

export async function updateDocument(formData: FormData) {
  await requireAdmin();

  const slug = String(formData.get("slug") ?? "").trim();
  if (!slug) fail("Document inconnu.");

  const existing = await getResource(slug);
  if (!existing) fail("Document inconnu.", slug);

  const parsed = readValues(formData, existing.niveau);
  if (!parsed.ok) fail(parsed.error, slug);
  const { values } = parsed;

  const supabase = await getServerSupabase();
  if (!supabase) fail("Espace membre non configuré.");

  const pages = readPages(formData);
  const { error } = await supabase
    .from("documents")
    .update({
      ...values,
      ...(pages !== null ? { pages } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("slug", slug);

  if (error) {
    console.error("update document:", error.message);
    fail(`Enregistrement impossible : ${error.message}`, slug);
  }

  const file = readFile(formData);
  if (file) {
    if (file.size > MAX_BYTES) fail("Fichier trop lourd : 25 Mo maximum.", slug);
    if (!(await isPdf(file))) fail("Le fichier choisi n’est pas un PDF valide.", slug);
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(documentPath({ kind: values.kind, slug }), file, {
        contentType: "application/pdf",
        upsert: true,
      });
    if (uploadError) {
      console.error("upload document:", uploadError.message);
      fail(`PDF non envoyé : ${uploadError.message}`, slug);
    }
  }

  const cover = await saveCover(supabase, slug, formData);
  if (cover && "error" in cover) fail(cover.error, slug);
  if (cover && "url" in cover) {
    const { error: coverError } = await supabase
      .from("documents")
      .update({ image: cover.url, updated_at: new Date().toISOString() })
      .eq("slug", slug);
    if (coverError) {
      console.error("cover url:", coverError.message);
      fail(`Couverture non enregistrée : ${coverError.message}`, slug);
    }
    const preview = await savePreviewPages(supabase, slug, formData);
    if ("error" in preview) console.error("preview pages:", preview.error);
  }

  revalidateDocument(values.kind, slug);
  redirect(`/admin/documents/${slug}?modifie=1`);
}

/** Envoie (ou remplace) seulement le PDF d'un document existant. */
export async function uploadDocument(formData: FormData) {
  await requireAdmin();

  const slug = String(formData.get("slug") ?? "");
  const resource = await getResource(slug);
  if (!resource) fail("Document inconnu.");

  const file = readFile(formData);
  if (!file) fail("Choisissez un fichier PDF.", slug);
  if (file.size > MAX_BYTES) fail("Fichier trop lourd : 25 Mo maximum.", slug);
  if (!(await isPdf(file))) fail("Le fichier choisi n’est pas un PDF valide.", slug);

  const supabase = await getServerSupabase();
  if (!supabase) fail("Espace membre non configuré.");

  const { error } = await supabase.storage.from(BUCKET).upload(documentPath(resource), file, {
    contentType: "application/pdf",
    upsert: true,
  });

  if (error) {
    console.error("upload document:", error.message);
    fail(`Envoi impossible : ${error.message}`, slug);
  }

  const updates: Record<string, unknown> = {};
  const pages = readPages(formData);
  if (pages !== null) updates.pages = pages;

  const cover = await saveCover(supabase, slug, formData);
  if (cover && "error" in cover) fail(cover.error, slug);
  if (cover && "url" in cover) {
    updates.image = cover.url;
    const preview = await savePreviewPages(supabase, slug, formData);
    if ("error" in preview) console.error("preview pages:", preview.error);
  }

  if (Object.keys(updates).length) {
    updates.updated_at = new Date().toISOString();
    const { error: updateError } = await supabase
      .from("documents")
      .update(updates)
      .eq("slug", slug);
    if (updateError) {
      console.error("upload metadata:", updateError.message);
      fail(`Métadonnées non enregistrées : ${updateError.message}`, slug);
    }
  }

  revalidateDocument(resource.kind, slug);
  redirect(back(`envoye=${slug}`));
}

/** Supprime le document du catalogue, son PDF et sa couverture. */
export async function deleteEntry(formData: FormData) {
  await requireAdmin();

  const slug = String(formData.get("slug") ?? "");
  if (!slug) fail("Document inconnu.");

  const resource = await getResource(slug);
  const supabase = await getServerSupabase();
  if (!supabase) fail("Espace membre non configuré.");

  if (resource) {
    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove([documentPath(resource)]);
    if (storageError) console.error("delete file:", storageError.message);
  }

  const covers = [`${slug}.jpg`];
  for (let page = 2; page <= PREVIEW_PAGE_LIMIT; page++) covers.push(`${slug}-p${page}.jpg`);
  const { error: coverError } = await supabase.storage.from(COVER_BUCKET).remove(covers);
  if (coverError) console.error("delete cover:", coverError.message);

  const { error } = await supabase.from("documents").delete().eq("slug", slug);
  if (error) {
    console.error("delete entry:", error.message);
    fail(`Suppression impossible : ${error.message}`, slug);
  }

  if (resource) revalidateDocument(resource.kind, slug);
  else revalidatePath("/admin/documents");
  redirect(back(`supprime=${encodeURIComponent(resource?.title ?? slug)}`));
}
