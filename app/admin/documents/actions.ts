"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getResource } from "@/lib/catalogue";
import { documentPath } from "@/lib/content-access";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAccount } from "@/lib/supabase/session";

const BUCKET = "ressources";
/** Limite du bucket : 25 Mo. Un PDF de livret complet tient dessous. */
const MAX_BYTES = 25 * 1024 * 1024;

const back = (params: string) => `/admin/documents?${params}`;

/**
 * L'autorisation réelle est la policy Storage (migration 0005) : elle n'accepte
 * que le rôle 'admin'. Le contrôle ci-dessous évite un appel inutile.
 */
export async function uploadDocument(formData: FormData) {
  const account = await getAccount();
  if (account?.profile.role !== "admin") redirect("/connexion?suite=/admin/documents");

  const slug = String(formData.get("slug") ?? "");
  const resource = getResource(slug);
  const file = formData.get("file");

  if (!resource) redirect(back("erreur=Document%20inconnu."));
  if (!(file instanceof File) || file.size === 0) {
    redirect(back(`erreur=${encodeURIComponent("Choisissez un fichier PDF.")}&doc=${slug}`));
  }
  if (file.size > MAX_BYTES) {
    redirect(back(`erreur=${encodeURIComponent("Fichier trop lourd : 25 Mo maximum.")}&doc=${slug}`));
  }

  const supabase = await getServerSupabase();
  if (!supabase) redirect(back("erreur=Espace%20membre%20non%20configur%C3%A9."));

  const target = documentPath(resource);
  const { error } = await supabase.storage.from(BUCKET).upload(target, file, {
    contentType: "application/pdf",
    upsert: true,
  });

  if (error) {
    console.error("upload document:", error.message);
    redirect(
      back(`erreur=${encodeURIComponent(`Envoi impossible : ${error.message}`)}&doc=${slug}`),
    );
  }

  revalidatePath("/admin/documents");
  revalidatePath(`/espace/lire/${slug}`);
  redirect(back(`envoye=${slug}`));
}

export async function deleteDocument(formData: FormData) {
  const account = await getAccount();
  if (account?.profile.role !== "admin") redirect("/connexion?suite=/admin/documents");

  const slug = String(formData.get("slug") ?? "");
  const resource = getResource(slug);
  if (!resource) redirect(back("erreur=Document%20inconnu."));

  const supabase = await getServerSupabase();
  if (!supabase) redirect(back("erreur=Espace%20membre%20non%20configur%C3%A9."));

  const { error } = await supabase.storage.from(BUCKET).remove([documentPath(resource)]);

  if (error) {
    console.error("delete document:", error.message);
    redirect(
      back(`erreur=${encodeURIComponent(`Suppression impossible : ${error.message}`)}&doc=${slug}`),
    );
  }

  revalidatePath("/admin/documents");
  redirect(back(`supprime=${slug}`));
}
