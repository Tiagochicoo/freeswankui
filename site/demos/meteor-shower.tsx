import { MeteorShower } from "@/components/swank/meteor-shower"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl dark bg-background text-foreground ring-1 ring-border">
      <MeteorShower />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold tracking-[-0.02em]">Pagerless</span>
          <span className="text-muted-foreground">Quiet for 9 days</span>
        </div>
        <div className="mt-auto max-w-md">
          <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Alerts that land</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">One message, to the right person, the first time.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Set up an alert</button>
            <button type="button" className="h-10 rounded-full bg-background/60 px-5 text-sm font-medium ring-1 ring-foreground/15 backdrop-blur-md transition active:scale-[0.97] hover:bg-background/90 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Integrations</button>
          </div>
        </div>
      </div>
    </section>
  )
}
