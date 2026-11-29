import Link from "next/link";
import type { FeaturedProject } from "@/lib/projects";
import StatusBadge from "./StatusBadge";

export default function ProjectRow({ project }: { project: FeaturedProject }) {
  return (
    <article className="group relative grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4">
        <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
          <Link href={`/projetos/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-petrol">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-slate">{project.client}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          {project.privateCode && (
            <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-slate">
              Código privado de cliente
            </span>
          )}
        </div>
      </div>

      <div className="md:col-span-8">
        <p className="max-w-[60ch] font-serif text-xl leading-relaxed">{project.summary}</p>
        <ul className="mt-5 grid gap-x-6 gap-y-2 text-[15px] sm:grid-cols-3">
          {project.proof.map((item) => (
            <li key={item} className="flex gap-2">
              <svg aria-hidden viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-petrol">
                <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-slate">{project.stack.join(", ")}</p>
        <p className="mt-5 text-sm font-medium text-petrol underline-offset-4 group-hover:underline">
          Ler estudo de caso
        </p>
      </div>
    </article>
  );
}
