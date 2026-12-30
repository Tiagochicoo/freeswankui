import { LedWall } from "@/components/swank/led-wall"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 ring-1 ring-border">
      <LedWall className="[mask-image:radial-gradient(70%_66%_at_50%_50%,transparent_42%,#000)]" />
      <div className="relative flex max-w-xl flex-col items-center text-center">
        <p className="mb-5 rounded-full bg-background/60 px-3 py-1 text-xs font-medium ring-1 ring-foreground/10 backdrop-blur-md">Saturday, March 6</p>
        <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Doors at nine</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">Four rooms, one wall of light and a sound system that needs its own truck.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Get tickets</button>
          <button type="button" className="h-10 rounded-full bg-background/60 px-5 text-sm font-medium ring-1 ring-foreground/15 backdrop-blur-md transition active:scale-[0.97] hover:bg-background/90 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Line-up</button>
        </div>
      </div>
    </section>
  )
}
