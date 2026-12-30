import { StaticText } from "@/components/swank/static-text"

export default function Demo() {
  return (
    <section className="flex min-h-88 w-full flex-col justify-center items-center text-center px-4 py-8">
      <h2><StaticText text="Channel nine" always className="text-4xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl" /></h2>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">Late films, strange documentaries and nobody talking over the credits.</p>
      <button type="button" className="mt-7 h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">See tonight’s list</button>
    </section>
  )
}
