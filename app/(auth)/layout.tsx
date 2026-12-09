export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="contenu" className="shell flex justify-center py-14 md:py-20">
      {children}
    </main>
  );
}
