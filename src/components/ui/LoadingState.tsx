export function LoadingState() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-neutral-200/80 bg-white py-16 shadow-sm"
      role="status"
      aria-live="polite"
      aria-label="Cargando catálogo"
    >
      <span
        className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-blue-600"
        aria-hidden
      />
      <p className="m-0 text-sm font-medium text-neutral-600">Cargando…</p>
    </div>
  );
}
