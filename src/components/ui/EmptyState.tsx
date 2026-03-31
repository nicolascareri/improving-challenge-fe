export interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div
      className="rounded-2xl border border-dashed border-neutral-300 bg-white/60 px-6 py-14 text-center shadow-sm"
      role="status"
    >
      <p className="mx-auto mb-2 text-4xl opacity-40" aria-hidden>
        📦
      </p>
      <p className="m-0 text-sm font-medium text-neutral-600">{message}</p>
    </div>
  );
}
