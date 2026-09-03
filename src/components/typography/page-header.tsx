export function PageHeader({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative border-b hairline overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 lg:px-10"
      >
        <div className="relative h-full w-full">
          {[0, 25, 50, 75, 100].map((p) => (
            <div
              key={p}
              className="absolute top-0 bottom-0 w-px bg-foreground/[0.06]"
              style={{ left: `${p}%` }}
            />
          ))}
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-20">
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 md:col-span-2 mono-meta text-muted-foreground">{index}</div>
          <div className="col-span-12 md:col-span-10 flex items-center gap-4">
            <span className="h-px flex-1 bg-foreground/20" />
            <span className="mono-meta text-muted-foreground">/ FIELD NOTE</span>
          </div>
        </div>
        <h1 className="mt-10 display-xl max-w-5xl">{title}</h1>
        <div className="mt-12 grid grid-cols-12 gap-6">
          <div className="hidden md:block md:col-span-2 mono-meta text-muted-foreground pt-2">
            — Abstract
          </div>
          <p className="col-span-12 md:col-span-7 body-lead">{description}</p>
        </div>
      </div>
    </section>
  );
}
