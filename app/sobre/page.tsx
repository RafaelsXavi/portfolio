import type { Metadata } from "next";
import Link from "next/link";
import { skills } from "@/lib/skills";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Quem é Rafael Silva Xavier e com o que trabalha.",
};

export default function Sobre() {
  return (
    <div className="grid gap-16 md:grid-cols-12">
      <div className="md:col-span-7">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Sobre</h1>
        <div className="mt-8 max-w-[62ch] space-y-6 font-serif text-lg leading-[1.7]">
          <p>
            Sou desenvolvedor full stack em Cotia, SP. Trabalho com o ecossistema JavaScript e TypeScript, com React e
            Next.js no front-end e Node.js no back-end, e também com PHP e MySQL quando o projeto pede.
          </p>
          <p>
            Antes de programar, passei cinco anos em operações na indústria e em telecomunicações, na MC Bauchemie e na
            Vivo. Foi lá que aprendi o que faz um sistema ser útil de verdade: ele precisa aguentar o pico do dia, ser
            fácil para quem opera e não deixar dúvida sobre o que aconteceu com cada pedido.
          </p>
          <p>
            Hoje levo isso para os sistemas que construo para pequenos negócios: loja online, caixa, delivery e painel
            de gestão integrados. Cuido de regra de negócio no servidor, de controle de acesso por perfil, de testes
            automatizados e da documentação que permite ao cliente seguir sem depender de mim para tudo.
          </p>
          <p>
            Estou concluindo a formação de Programador Full Stack no DevClub, com previsão de término em 2026.
          </p>
        </div>
        <p className="mt-10">
          <Link href="/curriculo" className="font-medium text-petrol underline underline-offset-4">
            Ver currículo completo
          </Link>
        </p>
      </div>

      <aside className="md:col-span-5 md:pt-24">
        <h2 className="text-xl font-semibold tracking-tight">Com o que trabalho</h2>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {skills.map((group) => (
            <div key={group.category} className="grid grid-cols-3 gap-4 py-4">
              <dt className="text-slate">{group.category}</dt>
              <dd className="col-span-2">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
