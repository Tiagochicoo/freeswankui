import { Swell } from "@/components/swank/swell"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <Swell className="top-[30%]!" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="max-w-md">
          <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Quiet growth, week after week</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Revenue, churn and cash in one line you can read from across the room.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Connect your bank</button>
            <button type="button" className="h-10 rounded-full bg-background/60 px-5 text-sm font-medium ring-1 ring-foreground/15 backdrop-blur-md transition active:scale-[0.97] hover:bg-background/90 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">See a demo</button>
          </div>
        </div>
      </div>
    </section>
  )
}
