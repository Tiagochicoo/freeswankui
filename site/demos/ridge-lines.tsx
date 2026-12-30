import { RidgeLines } from "@/components/swank/ridge-lines"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <RidgeLines className="max-sm:h-[58%]! max-sm:[mask-image:linear-gradient(#000_60%,transparent)] sm:left-[24%]! sm:[mask-image:linear-gradient(80deg,transparent_4%,#000_40%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold tracking-[-0.02em]">Low Cloud</span>
          <span className="text-muted-foreground">41 min</span>
        </div>
        <div className="mt-auto max-w-xs">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Field recordings, volume two</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Eleven tracks made on mountains, with nothing added.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Listen</button>
            <button type="button" className="h-10 rounded-full bg-background/60 px-5 text-sm font-medium ring-1 ring-foreground/15 backdrop-blur-md transition active:scale-[0.97] hover:bg-background/90 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Buy the record</button>
          </div>
        </div>
      </div>
    </section>
  )
}
