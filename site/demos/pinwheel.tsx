import { Pinwheel } from "@/components/swank/pinwheel"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <Pinwheel className="max-sm:h-3/5! max-sm:[mask-image:linear-gradient(#000_60%,transparent)] sm:left-[34%]! sm:[mask-image:linear-gradient(to_right,transparent,#000_30%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="mt-auto max-w-xs sm:mb-auto">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Turn a pile into a plan</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Drop in notes, links and half thoughts. It sorts them while you make tea.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Drop something in</button>
          </div>
        </div>
      </div>
    </section>
  )
}
