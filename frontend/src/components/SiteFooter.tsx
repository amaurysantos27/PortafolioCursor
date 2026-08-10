export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 py-10 text-center text-sm text-zinc-500">
      <p>
        Hecho con Next.js + GraphQL · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
