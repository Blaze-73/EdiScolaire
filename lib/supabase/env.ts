/**
 * Valeurs publiques du projet Supabase.
 * La clé « publishable » est faite pour être exposée au navigateur ; elle ne
 * donne aucun droit d'administration. Elle est ici en secours pour que
 * l'espace membre fonctionne aussi sur un hébergement (Vercel…) où les
 * variables d'environnement n'ont pas été renseignées au build.
 */
const DEFAULT_URL = "https://mmwicbpfiohwicbqvxbd.supabase.co";
const DEFAULT_ANON_KEY = "sb_publishable_Pr-qqBxP5hqd5ovl2Vpi0Q_jpBTiPQC";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_URL;
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_ANON_KEY;

/** Reste vrai tant que les deux valeurs ci-dessus sont renseignées. */
export const isSupabaseConfigured =
  SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;
