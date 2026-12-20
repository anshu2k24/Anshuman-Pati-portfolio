export function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-9 sm:py-12">
      <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <div className="divide-y divide-neutral-200 border-y border-neutral-200">{children}</div>
    </section>
  );
}

export function Entry({ title, meta, children }) {
  return (
    <details className="entry group">
      <summary className="flex cursor-pointer list-none items-center gap-4 py-4 hover:text-blue-700 focus-visible:outline-blue-600">
        <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <span className="text-lg font-semibold tracking-tight">{title}</span>
          {meta && <span className="text-sm text-neutral-600 sm:text-right">{meta}</span>}
        </span>
        <span aria-hidden="true" className="text-xl text-blue-700 group-open:rotate-45">+</span>
      </summary>
      <div className="max-w-3xl space-y-3 pb-6 leading-7 text-neutral-700">{children}</div>
    </details>
  );
}
