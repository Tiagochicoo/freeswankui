import { DustTrail } from "@/components/swank/dust-trail"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full items-center justify-center overflow-hidden rounded-2xl dark bg-background px-6 text-foreground ring-1 ring-border">
      <DustTrail idle />
      <div className="relative flex max-w-lg flex-col items-center text-center">
        <p className="text-xs font-medium text-muted-foreground">Move the mouse across the page</p>
        <h2 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl">Every room has weather</h2>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-balance text-muted-foreground">Lamps that change with the light outside your window.</p>
        <button type="button" className="mt-6 h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Meet the lamps</button>
      </div>
    </section>
  )
}
