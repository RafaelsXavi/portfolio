"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navLinks = [
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed left-0 top-0 z-40 w-full border-b border-line bg-paper/90 backdrop-blur print:hidden">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6"
      >
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-ink">
          Rafael Silva Xavier
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={clsx(
                "hidden rounded px-3 py-2 text-sm transition-colors sm:block",
                isActive(link.href) ? "text-ink underline decoration-petrol decoration-2 underline-offset-[6px]" : "text-slate hover:text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/projetos"
            className={clsx("rounded px-3 py-2 text-sm sm:hidden", isActive("/projetos") ? "text-ink" : "text-slate")}
          >
            Projetos
          </Link>
          <Link
            href="/curriculo"
            className="ml-1 rounded-md border border-ink px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Currículo
          </Link>
        </div>
      </nav>
    </header>
  );
}
