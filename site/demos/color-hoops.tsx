import { ColorHoops } from "@/components/swank/color-hoops"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 ring-1 ring-border">
      <ColorHoops className="[mask-image:linear-gradient(to_top,#000_20%,transparent_72%)]" />
      <div className="relative mb-32 flex max-w-xl flex-col items-center text-center">
        <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Good morning, Lisbon</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">Your city, your trains and your weather, on one page before coffee.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Set up my morning</button>
        </div>
      </div>
    </section>
  )
}
