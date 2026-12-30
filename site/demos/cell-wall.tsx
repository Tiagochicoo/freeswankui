import { CellWall } from "@/components/swank/cell-wall"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <CellWall className="[mask-image:linear-gradient(to_bottom,transparent_8%,#000_45%,transparent_92%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <h2 className="max-w-md text-3xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-4xl">Grown, not assembled</h2>
        <dl className="grid grid-cols-3 gap-3 sm:gap-6 [&>div]:flex [&>div]:flex-col">
          <div>
            <dd className="text-xl font-semibold tracking-[-0.04em] whitespace-nowrap tabular-nums sm:text-3xl">0.4 mm</dd>
            <dt className="mt-1 text-[13px] text-muted-foreground">Panel thickness</dt>
          </div>
          <div>
            <dd className="text-xl font-semibold tracking-[-0.04em] whitespace-nowrap tabular-nums sm:text-3xl">38%</dd>
            <dt className="mt-1 text-[13px] text-muted-foreground">Less material</dt>
          </div>
          <div>
            <dd className="text-xl font-semibold tracking-[-0.04em] whitespace-nowrap tabular-nums sm:text-3xl">1,200 h</dd>
            <dt className="mt-1 text-[13px] text-muted-foreground">Salt spray test</dt>
          </div>
        </dl>
      </div>
    </section>
  )
}
