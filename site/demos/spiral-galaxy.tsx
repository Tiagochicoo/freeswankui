import { SpiralGalaxy } from "@/components/swank/spiral-galaxy"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 dark bg-background text-foreground ring-1 ring-border">
      <SpiralGalaxy className="-top-36!" />
      <div className="relative mt-auto mb-7 flex max-w-xl flex-col items-center text-center">
        <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Look further back</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">A telescope the size of a lunch box, and a guide that knows what you are looking at.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Point it up</button>
        </div>
      </div>
    </section>
  )
}
