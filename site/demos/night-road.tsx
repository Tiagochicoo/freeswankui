import { NightRoad } from "@/components/swank/night-road"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl dark bg-background text-foreground ring-1 ring-border">
      <NightRoad className="max-sm:h-[58%]! max-sm:[mask-image:linear-gradient(#000_70%,transparent)] sm:left-[22%]!" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold tracking-[-0.02em]">Backroad</span>
          <span className="text-muted-foreground">38 min to home</span>
        </div>
        <div className="mt-auto max-w-xs sm:mt-8 sm:mb-auto">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Home before the news</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Live traffic for people who drive the same road every day.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Add my route</button>
          </div>
        </div>
      </div>
    </section>
  )
}
