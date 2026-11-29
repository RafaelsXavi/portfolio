import clsx from "clsx";
import type { ProjectStatus } from "@/lib/projects";

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  const live = status === "Em produção";
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        live ? "bg-petrol-soft text-petrol" : "bg-[#fbf3df] text-[#7a5500]"
      )}
    >
      <span aria-hidden className={clsx("h-1.5 w-1.5 rounded-full", live ? "bg-petrol" : "bg-amber")} />
      {status}
    </span>
  );
}
