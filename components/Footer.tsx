import Link from "next/link";
import { contact } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Rafael Silva Xavier, Cotia, SP</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${contact.email}`} className="hover:text-ink">
              {contact.email}
            </a>
          </li>
          <li>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              GitHub
            </a>
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
          </li>
          <li>
            <Link href="/curriculo" className="hover:text-ink">
              Currículo
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
