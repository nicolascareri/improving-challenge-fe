export interface ErrorBannerProps {
  message: string;
}

export function ErrorBanner({ message }: ErrorBannerProps) {
  return (
    <div
      className="mt-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 shadow-sm"
      role="alert"
    >
      <span className="shrink-0 text-base leading-none" aria-hidden>
        ⚠
      </span>
      <p className="m-0 font-medium leading-relaxed">{message}</p>
    </div>
  );
}
