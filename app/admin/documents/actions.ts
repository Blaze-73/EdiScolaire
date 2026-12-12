"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cycles, domaines, kinds } from "@/content/taxonomy";
import type { CoverTone, Cycle, Domaine, ResourceKind } from "@/content/types";
import { getResource } from "@/lib/catalogue";
import { documentPath } from "@/lib/content-access";
import { slugify } from "@/lib/documents";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAccount } from "@/lib/supabase/session";

const BUCKET = "ressources";
/** Limite du bucket : 25 Mo. Un PDF de livret complet tient dessous. */
const MAX_BYTES = 25 * 1024 * 1024;

const TONES: CoverTone[] = ["paper", "sage", "saffron", "clay", "ink"];
const KIND_IDS = Object.keys(kinds) as ResourceKind[];
const CYCLE_IDS = cycles.map((cycle) => cycle.id) as Cycle[];
const DOMAINE_IDS = Object.keys(domaines) as Domaine[];

const back = (params: string) => `/admin/documents?${params}`;
/** Arrête l'action et revient sur la liste avec le message d'erreur. */
function fail(message: string, slug?: string): never {
  redirect(back(`erreur=${encodeURIComponent(message)}${slug ? `&doc=${slug}` : ""}`));
}

type Values = {
  title: string;
  kind: ResourceKind;
  cycle: Cycle;
  domaine: Domaine | null;
  niveau: string;
  summary: string;
  pages: number;
  price: number | null;
  tone: CoverTone;
  visibility: "public" | "abonnes";
  published_at: string;
};

/**
 * Les champs du formulaire, vérifiés un par un. Une valeur inconnue retombe sur
 * un défaut sûr : la page ne peut pas écrire n'importe quoi dans la table.
 */
function readValues(formData: FormData): { ok: true; values: Values } | { ok: false; error: string } {
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 3) return { ok: false, error: "Donnez un titre d’au moins 3 caractères." };

  const kindRaw = String(formData.get("kind") ?? "");
  const cycleRaw = String(formData.get("cycle") ?? "");
  const domaineRaw = String(formData.get("domaine") ?? "");
  const toneRaw = String(formData.get("tone") ?? "paper");
  const visibilityRaw = String(formData.get("visibility") ?? "abonnes");

  if (!KIND_IDS.includes(kindRaw as ResourceKind)) {
    return { ok: false, error: "Choisissez un type de document." };
  }
  if (!CYCLE_IDS.includes(cycleRaw as Cycle)) {
    return { ok: false, error: "Choisissez un cycle." };
  }
  if (domaineRaw && !DOMAINE_IDS.includes(domaineRaw as Domaine)) {
    return { ok: false, error: "Ce domaine n’existe pas." };
  }

  const niveau = String(formData.get("niveau") ?? "").trim();
  if (!niveau) return { ok: false, error: "Indiquez le niveau (CE1, 4e, Tronc commun…)." };

  const pagesRaw = Number(formData.get("pages") ?? 0);
  if (!Number.isFinite(pagesRaw) || pagesRaw < 0 || pagesRaw > 2000) {
    return { ok: false, error: "Le nombre de pages doit être compris entre 0 et 2000." };
  }

  const priceRaw = String(formData.get("price") ?? "").trim();
  const price = priceRaw === "" ? null : Number(priceRaw);
  if (price !== null && (!Number.isFinite(price) || price < 0 || price > 99999)) {
    return { ok: false, error: "Le prix doit être un nombre positif, ou vide." };
  }

  const dateRaw = String(formData.get("published_at") ?? "").trim();
  const publishedAt = /^\d{4}-\d{2}-\d{2}$/.test(dateRaw)
    ? dateRaw
    : new Date().toISOString().slice(0, 10);

  return {
    ok: true,
    values: {
      title,
      kind: kindRaw as ResourceKind,
      cycle: cycleRaw as Cycle,
      domaine: domaineRaw ? (domaineRaw as Domaine) : null,
      niveau,
      summary: String(formData.get("summary") ?? "").trim(),
      pages: Math.round(pagesRaw),
      price,
      tone: TONES.includes(toneRaw as CoverTone) ? (toneRaw as CoverTone) : "paper",
      visibility: visibilityRaw === "public" ? "public" : "abonnes",
      published_at: publishedAt,
    },
  };
}

function readFile(formData: FormData): File | null {
  const file = formData.get("file");
  return file instanceof File && file.size > 0 ? file : null;
}

/** Met à jour les pages publiques d'un document, tout de suite. */
function revalidateDocument(kind: ResourceKind, slug: string) {
  revalidatePath("/admin/documents");
  revalidatePath("/espace");
  revalidatePath("/espace/bibliotheque");
  revalidatePath("/espace/lire/" + slug);
  revalidatePath(`/${kind === "fiche" ? "fiches" : kind === "livret" ? "librairie" : kind}`);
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

  const { error } = await supabase.from("documents").insert({ slug, ...values });
  if (error) {
    console.error("create document:", error.message);
    fail(`Création impossible : ${error.message}`);
  }

  const file = readFile(formData);
  if (file) {
    if (file.size > MAX_BYTES) {
      revalidatePath("/admin/documents");
      redirect(`/admin/documents?doc=${slug}&nouveau=1&erreur=${encodeURIComponent("Fichier trop lourd : 25 Mo maximum.")}`);
    }
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(documentPath({ kind: values.kind, slug }), file, {
        contentType: "application/pdf",
        upsert: true,
      });
    if (uploadError) {
      console.error("upload document:", uploadError.message);
      revalidatePath("/admin/documents");
      redirect(`/admin/documents?doc=${slug}&nouveau=1&erreur=${encodeURIComponent(`PDF non envoyé : ${uploadError.message}`)}`);
    }
  }

  revalidateDocument(values.kind, slug);
  redirect(back(`cree=${slug}`));
}

export async function updateDocument(formData: FormData) {
  await requireAdmin();

  const slug = String(formData.get("slug") ?? "").trim();
  if (!slug) fail("Document inconnu.");

  const parsed = readValues(formData);
  if (!parsed.ok) fail(parsed.error, slug);
  const { values } = parsed;

  const supabase = await getServerSupabase();
  if (!supabase) fail("Espace membre non configuré.");

  const { error } = await supabase
    .from("documents")
    .update({ ...values, updated_at: new Date().toISOString() })
    .eq("slug", slug);

  if (error) {
    console.error("update document:", error.message);
    fail(`Enregistrement impossible : ${error.message}`, slug);
  }

  const file = readFile(formData);
  if (file) {
    if (file.size > MAX_BYTES) fail("Fichier trop lourd : 25 Mo maximum.", slug);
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

  revalidatePath("/admin/documents");
  revalidatePath(`/espace/lire/${slug}`);
  redirect(back(`envoye=${slug}`));
}

/** Retire le PDF sans toucher à la fiche du document. */
export async function deleteDocument(formData: FormData) {
  await requireAdmin();

  const slug = String(formData.get("slug") ?? "");
  const resource = await getResource(slug);
  if (!resource) fail("Document inconnu.");

  const supabase = await getServerSupabase();
  if (!supabase) fail("Espace membre non configuré.");

  const { error } = await supabase.storage.from(BUCKET).remove([documentPath(resource)]);

  if (error) {
    console.error("delete document:", error.message);
    fail(`Suppression impossible : ${error.message}`, slug);
  }

  revalidatePath("/admin/documents");
  redirect(back(`retire=${slug}`));
}

/** Supprime le document du catalogue et son PDF. */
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

  const { error } = await supabase.from("documents").delete().eq("slug", slug);
  if (error) {
    console.error("delete entry:", error.message);
    fail(`Suppression impossible : ${error.message}`, slug);
  }

  if (resource) revalidateDocument(resource.kind, slug);
  else revalidatePath("/admin/documents");
  redirect(back(`supprime=${slug}`));
}
