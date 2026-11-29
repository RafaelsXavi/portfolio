import { otherProjects } from "@/lib/projects";

export default function OtherProjects() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {otherProjects.map((p) => (
        <li key={p.name} className="grid gap-2 py-5 md:grid-cols-12 md:gap-10">
          <p className="font-semibold md:col-span-4">{p.name}</p>
          <div className="md:col-span-6">
            <p>{p.description}</p>
            <p className="mt-1 text-sm text-slate">{p.stack.join(", ")}</p>
          </div>
          <div className="flex gap-4 text-sm md:col-span-2 md:justify-end">
            {p.repoUrl && (
              <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="text-petrol underline-offset-4 hover:underline">
                Código
              </a>
            )}
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-petrol underline-offset-4 hover:underline">
                Site
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
