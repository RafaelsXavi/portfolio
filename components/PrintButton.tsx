"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-md border border-ink px-4 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-paper print:hidden"
    >
      Imprimir ou salvar em PDF
    </button>
  );
}
