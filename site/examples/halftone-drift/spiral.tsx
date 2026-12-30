import { HalftoneDrift } from "@/components/swank/halftone-drift"

export default function Example() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <HalftoneDrift pattern="spiral" className="max-sm:h-3/5! max-sm:[mask-image:linear-gradient(#000_60%,transparent)] sm:left-1/4! sm:[mask-image:linear-gradient(100deg,transparent_16%,#000_52%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="mt-auto max-w-xs">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Loud paper, quiet ink</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Risograph prints in runs of fifty. Three colors, one afternoon.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Send artwork</button>
          </div>
        </div>
      </div>
    </section>
  )
}
