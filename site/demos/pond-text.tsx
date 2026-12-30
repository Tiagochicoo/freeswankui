import { PondText } from "@/components/swank/pond-text"

export default function Demo() {
  return (
    <section className="relative h-96 w-full overflow-hidden rounded-2xl bg-card ring-1 ring-border">
      <PondText text="The lake was quiet until somebody threw a stone, and then every word on the page had to move over a little." className="absolute inset-3 h-auto w-auto [mask-image:linear-gradient(to_top,transparent_18%,#000_62%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <h2 className="text-4xl font-semibold tracking-[-0.045em]">Still water</h2>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted-foreground">A short story you can put your hand in.</p>
      </div>
    </section>
  )
}
