import { HalftoneDrift } from "@/components/swank/halftone-drift"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <HalftoneDrift className="max-sm:[mask-image:linear-gradient(#000_20%,transparent_56%)] sm:[mask-image:linear-gradient(25deg,transparent_34%,#000_78%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="mt-auto max-w-md">
          <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Issue 14: Weather</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Forty pages on clouds, umbrellas and the people who name storms.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Order a copy</button>
          </div>
        </div>
      </div>
    </section>
  )
}
