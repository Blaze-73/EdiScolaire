import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MemberNav } from "@/components/member/member-nav";
import { SetupNotice } from "@/components/member/setup-notice";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getAccount } from "@/lib/supabase/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mon espace",
  robots: { index: false, follow: false },
};

export default async function EspaceLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) return <SetupNotice />;

  const account = await getAccount();
  if (!account) redirect("/connexion?suite=/espace");

  return (
    <main id="contenu" className="shell grid gap-8 py-10 md:py-14 lg:grid-cols-[15rem_1fr] lg:gap-14">
      <MemberNav
        name={account.profile.full_name || account.user.email || "Mon compte"}
        role={account.profile.role}
        active={account.active}
      />
      <div className="min-w-0">{children}</div>
    </main>
  );
}
