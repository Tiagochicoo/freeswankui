import { EveningLines } from "@/components/swank/evening-lines"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <EveningLines className="[mask-image:linear-gradient(35deg,transparent_22%,#000_70%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold tracking-[-0.02em]">Nightline</span>
          <span className="text-muted-foreground">Next: 00:42</span>
        </div>
        <div className="mt-auto max-w-sm">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">The last train is not the end</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Late trips, shared rides and night buses in one map.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Plan a trip home</button>
          </div>
        </div>
      </div>
    </section>
  )
}
