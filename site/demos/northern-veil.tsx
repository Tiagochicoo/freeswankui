import { NorthernVeil } from "@/components/swank/northern-veil"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl dark bg-background text-foreground ring-1 ring-border">
      <NorthernVeil className="-top-[22%]!" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold tracking-[-0.02em]">Nordlys Cabins</span>
          <span className="text-foreground/75">Clear until 04:00</span>
        </div>
        <div className="mt-auto max-w-md">
          <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Sleep under the lights</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-foreground/75">Glass cabins at 69 degrees north. We wake you when the sky starts to move.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">See open nights</button>
          </div>
        </div>
      </div>
    </section>
  )
}
