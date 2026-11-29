import type { Metadata } from "next";
import ProjectRow from "@/components/ProjectRow";
import OtherProjects from "@/components/OtherProjects";
import { featuredProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Sistemas de loja online, PDV, delivery e gestão construídos por Rafael Silva Xavier.",
};

export default function Projetos() {
  return (
    <>
      <header className="max-w-3xl pb-10">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Projetos</h1>
        <p className="mt-4 font-serif text-xl leading-relaxed text-slate">
          Os três primeiros são sistemas completos feitos para clientes. O código do Adega Jhow e da Lavandé é privado;
          os estudos de caso descrevem o que foi construído e como a qualidade foi garantida.
        </p>
      </header>

      <section aria-label="Sistemas para clientes">
        {featuredProjects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </section>

      <section aria-labelledby="outros" className="mt-16">
        <h2 id="outros" className="mb-6 text-2xl font-semibold tracking-tight">
          Outros projetos
        </h2>
        <OtherProjects />
      </section>
    </>
  );
}
