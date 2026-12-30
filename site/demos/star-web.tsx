import { StarWeb } from "@/components/swank/star-web"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 ring-1 ring-border">
      <StarWeb className="[mask-image:radial-gradient(70%_66%_at_50%_50%,transparent_42%,#000)]" />
      <div className="relative flex max-w-xl flex-col items-center text-center">
        <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Who knows whom</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">See how people, places and payments connect, then open any line to check the source.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Explore a sample</button>
        </div>
      </div>
    </section>
  )
}
