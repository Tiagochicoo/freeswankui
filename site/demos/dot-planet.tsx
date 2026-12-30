import { DotPlanet } from "@/components/swank/dot-planet"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <DotPlanet className="-top-4! left-[36%]!" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <h2 className="max-w-md text-3xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-4xl">Close to everyone you serve</h2>
        <dl className="grid grid-cols-3 gap-3 sm:gap-6 [&>div]:flex [&>div]:flex-col">
          <div>
            <dd className="text-xl font-semibold tracking-[-0.04em] whitespace-nowrap tabular-nums sm:text-3xl">42</dd>
            <dt className="mt-1 text-[13px] text-muted-foreground">Regions</dt>
          </div>
          <div>
            <dd className="text-xl font-semibold tracking-[-0.04em] whitespace-nowrap tabular-nums sm:text-3xl">19 ms</dd>
            <dt className="mt-1 text-[13px] text-muted-foreground">Median reply</dt>
          </div>
          <div>
            <dd className="text-xl font-semibold tracking-[-0.04em] whitespace-nowrap tabular-nums sm:text-3xl">99.99%</dd>
            <dt className="mt-1 text-[13px] text-muted-foreground">Uptime this year</dt>
          </div>
        </dl>
      </div>
    </section>
  )
}
