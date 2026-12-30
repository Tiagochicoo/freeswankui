import { EmberRise } from "@/components/swank/ember-rise"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 dark bg-background text-foreground ring-1 ring-border">
      <EmberRise />
      <div className="relative mb-10 flex max-w-xl flex-col items-center text-center">
        <p className="mb-5 rounded-full bg-background/60 px-3 py-1 text-xs font-medium ring-1 ring-foreground/10 backdrop-blur-md">Open Wednesday to Sunday</p>
        <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Dinner over fire</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">One menu, twelve seats and a grill that never goes out.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Reserve a seat</button>
        </div>
      </div>
    </section>
  )
}
