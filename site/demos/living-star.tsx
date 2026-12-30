import { LivingStar } from "@/components/swank/living-star"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <LivingStar className="max-sm:h-[58%]! sm:left-[38%]! sm:[mask-image:linear-gradient(to_right,transparent,#000_30%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="mt-auto max-w-xs sm:mb-auto">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">A model with a pulse</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">Trained on forty years of solar weather. Warns you nine hours before a storm.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Read the paper</button>
          </div>
        </div>
      </div>
    </section>
  )
}
