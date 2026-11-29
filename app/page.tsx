import Link from "next/link";
import OrderTicket from "@/components/OrderTicket";
import ProjectRow from "@/components/ProjectRow";
import OtherProjects from "@/components/OtherProjects";
import { featuredProjects } from "@/lib/projects";
import { contact } from "@/lib/contact";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-14 pb-20 pt-6 md:grid-cols-12 md:pt-12">
        <div className="md:col-span-7">
          <p className="text-slate">Rafael Silva Xavier, desenvolvedor full stack</p>
          <h1 className="mt-5 max-w-[16ch] text-[2.6rem] font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Sistemas de venda e operação para negócios que precisam funcionar todo dia.
          </h1>
          <p className="mt-6 max-w-[54ch] font-serif text-xl leading-relaxed text-slate">
            Construo loja online, caixa, delivery e painel de gestão como um sistema só, com o estoque, os pedidos e os
            pagamentos falando a mesma língua. Testado, documentado e pronto para entregar ao cliente.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/projetos"
              className="rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-petrol"
            >
              Ver projetos
            </Link>
            <a
              href={`mailto:${contact.email}`}
              className="rounded-md border border-line bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              Enviar e-mail
            </a>
          </div>
        </div>
        <div className="md:col-span-5">
          <OrderTicket />
        </div>
      </section>

      <section aria-labelledby="sistemas" className="pt-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <h2 id="sistemas" className="text-2xl font-semibold tracking-tight">
            Sistemas construídos para clientes
          </h2>
          <Link href="/projetos" className="text-sm text-petrol underline-offset-4 hover:underline">
            Todos os projetos
          </Link>
        </div>
        {featuredProjects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </section>

      <section aria-labelledby="como-trabalho" className="mt-16 grid gap-10 rounded-lg bg-ink px-8 py-12 text-paper md:grid-cols-12 md:px-12">
        <h2 id="como-trabalho" className="text-2xl font-semibold tracking-tight md:col-span-4">
          Como eu trabalho
        </h2>
        <dl className="grid gap-8 sm:grid-cols-2 md:col-span-8">
          <div>
            <dt className="font-semibold">Regra de negócio no servidor</dt>
            <dd className="mt-2 text-[#b8c4cd]">
              Preço, estoque e status do pedido são validados na API, nunca só na tela.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Segredos fora do navegador</dt>
            <dd className="mt-2 text-[#b8c4cd]">
              Chaves de pagamento, banco e upload ficam em variáveis de ambiente do servidor.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Teste antes de entregar</dt>
            <dd className="mt-2 text-[#b8c4cd]">
              Lint, typecheck, testes automatizados e ambiente local isolado antes de cada deploy.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Documentação de passagem</dt>
            <dd className="mt-2 text-[#b8c4cd]">
              Cada projeto tem guia de instalação, configuração e checklist de entrega ao cliente.
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="outros" className="mt-20">
        <h2 id="outros" className="mb-6 text-2xl font-semibold tracking-tight">
          Outros projetos
        </h2>
        <OtherProjects />
      </section>

      <section aria-labelledby="contato-home" className="mt-20 max-w-2xl">
        <h2 id="contato-home" className="text-3xl font-semibold tracking-tight">
          Tem uma operação que precisa de sistema?
        </h2>
        <p className="mt-4 font-serif text-lg leading-relaxed text-slate">
          Estou aberto a vagas de desenvolvimento full stack e a projetos freelance. Respondo por e-mail ou LinkedIn.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <a href={`mailto:${contact.email}`} className="font-medium text-petrol underline underline-offset-4">
            {contact.email}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-petrol underline underline-offset-4">
            LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}
