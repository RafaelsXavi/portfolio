import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import { featuredProjects } from "@/lib/projects";
import { skills } from "@/lib/skills";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Currículo",
  description: "Currículo de Rafael Silva Xavier, desenvolvedor web full stack.",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="border-b border-ink pb-2 text-lg font-semibold tracking-tight">{children}</h2>;
}

export default function Curriculo() {
  return (
    <div className="mx-auto max-w-4xl rounded-lg border border-line bg-surface px-6 py-10 md:px-12 print:max-w-none print:border-0 print:p-0">
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Rafael Silva Xavier</h1>
          <p className="mt-1 text-lg text-petrol">Desenvolvedor Web Full Stack</p>
        </div>
        <ul className="space-y-1 text-sm md:text-right">
          <li>{contact.location}</li>
          <li>
            <a href={contact.phoneHref} className="hover:text-petrol">{contact.phone}</a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="hover:text-petrol">{contact.email}</a>
          </li>
          <li>
            <a href={contact.linkedin} className="hover:text-petrol">linkedin.com/in/rafaels-xavier</a>
          </li>
          <li>
            <a href={contact.github} className="hover:text-petrol">github.com/RafaelsXavi</a>
          </li>
        </ul>
      </header>

      <section className="mt-10">
        <SectionTitle>Resumo</SectionTitle>
        <p className="mt-4 font-serif text-[17px] leading-[1.65]">
          Desenvolvedor full stack com foco em sistemas de venda e operação para pequenos negócios: loja online, PDV,
          delivery e painéis administrativos. Trabalho com React, Next.js, Node.js e TypeScript, além de PHP e MySQL, e
          com automações em n8n. Trago cinco anos de experiência em operações industriais e de telecomunicações, com
          disciplina de prazos e resolução de problemas sob pressão.
        </p>
      </section>

      <div className="mt-10 grid gap-10 md:grid-cols-3 print:grid-cols-3">
        <div className="space-y-10 md:col-span-2 print:col-span-2">
          <section>
            <SectionTitle>Experiência</SectionTitle>
            <div className="mt-4 space-y-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">Desenvolvedor Full Stack, freelancer</h3>
                  <span className="text-sm text-slate">2023 até hoje</span>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] marker:text-petrol">
                  <li>
                    Desenvolvimento de sistemas para clientes com loja online, PDV e painel de pedidos (Adega Jhow, Lavandé
                    e Sabor Real).
                  </li>
                  <li>Mais de 5 landing pages focadas em conversão e performance, com PageSpeed acima de 90.</li>
                  <li>Workflows em n8n que automatizaram cerca de 40 horas mensais de tarefas manuais para empresas locais.</li>
                  <li>Versionamento com Git e Conventional Commits, testes automatizados e documentação de entrega.</li>
                </ul>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">Operações, MC Bauchemie e Vivo</h3>
                  <span className="text-sm text-slate">5 anos</span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed">
                  Atuação em ambientes industriais e de telecomunicações de alta demanda, com análise de falhas em campo e
                  cumprimento de prazos operacionais.
                </p>
              </div>
            </div>
          </section>

          <section>
            <SectionTitle>Projetos</SectionTitle>
            <div className="mt-4 space-y-5">
              {featuredProjects.map((p) => (
                <div key={p.slug}>
                  <h3 className="font-semibold">
                    {p.name} <span className="font-normal text-slate">({p.client})</span>
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed">{p.summary}</p>
                  <p className="mt-1 text-sm text-slate">{p.stack.join(", ")}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-10">
          <section>
            <SectionTitle>Formação</SectionTitle>
            <h3 className="mt-4 font-semibold">Programador Full Stack, DevClub</h3>
            <p className="mt-1 text-[15px]">JavaScript, Node.js, React e SQL</p>
            <p className="text-sm text-slate">Previsão de conclusão: 2026</p>
          </section>

          <section>
            <SectionTitle>Competências</SectionTitle>
            <dl className="mt-4 space-y-3 text-[15px]">
              {skills.map((g) => (
                <div key={g.category}>
                  <dt className="text-sm text-slate">{g.category}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <PrintButton />
        </div>
      </div>
    </div>
  );
}
