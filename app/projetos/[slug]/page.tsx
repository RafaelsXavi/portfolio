import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StatusBadge from "@/components/StatusBadge";
import { featuredProjects, getProject } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = featuredProjects.findIndex((p) => p.slug === project.slug);
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <article>
      <Link href="/projetos" className="text-sm text-slate hover:text-ink">
        Voltar para projetos
      </Link>

      <header className="mt-8 grid gap-10 border-b border-line pb-12 md:grid-cols-12">
        <div className="md:col-span-8">
          <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">{project.name}</h1>
          <p className="mt-6 max-w-[56ch] font-serif text-2xl leading-snug">{project.summary}</p>
        </div>
        <dl className="grid content-start gap-5 text-[15px] md:col-span-4">
          <div>
            <dt className="text-slate">Cliente</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt className="text-slate">Meu papel</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt className="text-slate">Situação</dt>
            <dd className="mt-1">
              <StatusBadge status={project.status} />
            </dd>
          </div>
          <div>
            <dt className="text-slate">Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-slate">Código</dt>
            <dd>
              {project.repoUrl ? (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-petrol underline underline-offset-4">
                  Ver no GitHub
                </a>
              ) : (
                "Privado, sob acordo com o cliente."
              )}
            </dd>
          </div>
          {project.liveUrl && (
            <div>
              <dt className="text-slate">Site</dt>
              <dd>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-petrol underline underline-offset-4">
                  Abrir site
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div className="grid gap-10 py-12 md:grid-cols-12">
        <h2 className="text-xl font-semibold tracking-tight md:col-span-4">O problema</h2>
        <p className="max-w-[62ch] font-serif text-lg leading-[1.7] md:col-span-8">{project.context}</p>
      </div>

      {project.sections.map((section) => (
        <section key={section.title} className="grid gap-10 border-t border-line py-12 md:grid-cols-12">
          <h2 className="text-xl font-semibold tracking-tight md:col-span-4">{section.title}</h2>
          <ul className="max-w-[62ch] space-y-3 font-serif text-lg leading-[1.6] md:col-span-8">
            {section.items.map((item) => (
              <li key={item} className="relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-petrol">
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <nav aria-label="Próximo projeto" className="mt-8 border-t border-ink pt-8">
        <p className="text-sm text-slate">Próximo estudo de caso</p>
        <Link href={`/projetos/${next.slug}`} className="mt-1 inline-block text-3xl font-semibold tracking-tight hover:text-petrol">
          {next.name}
        </Link>
      </nav>
    </article>
  );
}
