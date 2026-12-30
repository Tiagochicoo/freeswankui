import { TwinkleGrid } from "@/components/swank/twinkle-grid"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <TwinkleGrid className="max-sm:[mask-image:linear-gradient(#000_16%,transparent_52%)] sm:[mask-image:linear-gradient(100deg,transparent_38%,#000_76%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="mt-auto max-w-xs sm:mb-auto">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Every commit, lit up</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">A year of your team’s work on one wall. Hang it in the office or keep it in a tab.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Connect a repo</button>
          </div>
        </div>
      </div>
    </section>
  )
}
