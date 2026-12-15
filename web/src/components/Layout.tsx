// A moldura comum: menu, conteúdo da rota atual (Outlet) e rodapé.
import { Link, Outlet } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { to: "/", label: "Jogos" },
  { to: "/players", label: "Jogadores" },
  { to: "/live", label: "Ao vivo" },
] as const;

export function Layout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-wrap items-center gap-6 border-b border-border pb-4">
        <span className="text-lg font-bold text-primary">PlayDesk</span>
        <nav aria-label="Principal" className="flex gap-4">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/", includeSearch: false }}
              activeProps={{ className: "font-semibold text-primary" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="text-sm text-muted-foreground">Projeto de estudo com dados fictícios.</footer>
    </div>
  );
}
