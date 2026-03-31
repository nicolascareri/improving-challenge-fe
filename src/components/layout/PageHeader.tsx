export interface ListPageHeaderProps {
  variant: 'list';
  title: string;
  favoritesCount: number;
}

export interface DetailPageHeaderProps {
  variant: 'detail';
  favoritesCount: number;
  onBack: () => void;
  backLabel?: string;
}

export type PageHeaderProps = ListPageHeaderProps | DetailPageHeaderProps;

export function PageHeader(props: PageHeaderProps) {
  const badge = (
    <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-sm font-medium text-rose-900 shadow-sm ring-1 ring-rose-200/70">
      <span className="text-base leading-none" aria-hidden>
        ♥
      </span>
      <span>
        Favoritos: <strong className="font-semibold">{props.favoritesCount}</strong>
      </span>
    </span>
  );

  if (props.variant === 'list') {
    return (
      <header className="mb-8 border-b border-neutral-200/80 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
              Catálogo
            </p>
            <h1 className="m-0 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              {props.title}
            </h1>
          </div>
          {badge}
        </div>
      </header>
    );
  }

  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/80 pb-6">
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        onClick={props.onBack}
      >
        <span aria-hidden className="text-lg leading-none">
          ←
        </span>
        {props.backLabel ?? 'Volver al listado'}
      </button>
      {badge}
    </header>
  );
}
