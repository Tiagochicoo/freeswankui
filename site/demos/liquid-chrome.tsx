import { LiquidChrome } from "@/components/swank/liquid-chrome"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <LiquidChrome />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="mt-auto max-w-xs rounded-2xl bg-background/75 p-5 backdrop-blur-xl ring-1 ring-foreground/10">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Hardware, poured</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-foreground/80">Door handles, taps and hinges cast in one piece and polished by hand.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">See the collection</button>
          </div>
        </div>
      </div>
    </section>
  )
}
