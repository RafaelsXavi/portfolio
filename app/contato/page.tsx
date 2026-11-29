import type { Metadata } from "next";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com Rafael Silva Xavier sobre vagas ou projetos.",
};

const channels = [
  { label: "E-mail", value: contact.email, href: `mailto:${contact.email}`, external: false },
  { label: "LinkedIn", value: "linkedin.com/in/rafaels-xavier", href: contact.linkedin, external: true },
  { label: "GitHub", value: "github.com/RafaelsXavi", href: contact.github, external: true },
];

export default function Contato() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Contato</h1>
      <p className="mt-6 max-w-[54ch] font-serif text-xl leading-relaxed text-slate">
        Para vagas de desenvolvimento ou um sistema para o seu negócio, o caminho mais rápido é o e-mail. Conte em poucas
        linhas o que precisa e eu respondo com os próximos passos.
      </p>

      <ul className="mt-12 divide-y divide-line border-y border-line">
        {channels.map((c) => (
          <li key={c.label}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid gap-1 py-6 sm:grid-cols-3 sm:items-baseline"
            >
              <span className="text-slate">{c.label}</span>
              <span className="break-all text-xl font-medium group-hover:text-petrol sm:col-span-2 sm:text-2xl">
                {c.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
