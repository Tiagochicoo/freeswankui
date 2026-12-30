import { StarTrails } from "@/components/swank/star-trails"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 dark bg-background text-foreground ring-1 ring-border">
      <StarTrails className="[mask-image:radial-gradient(60%_60%_at_50%_45%,transparent_30%,#000)]" />
      <div className="relative flex max-w-xl flex-col items-center text-center">
        <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">One night, eight hours</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">Leave the shutter open. We take care of heat, noise and dead pixels.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">See the camera</button>
        </div>
      </div>
    </section>
  )
}
