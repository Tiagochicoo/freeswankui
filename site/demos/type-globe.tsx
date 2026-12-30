import { TypeGlobe } from "@/components/swank/type-globe"

export default function Demo() {
  return (
    <section className="flex w-full flex-col items-center justify-center gap-8 py-4 sm:flex-row sm:gap-14">
      <TypeGlobe text="Oslo  Lima  Accra  Perth" className="max-w-80 text-indigo-600 dark:text-indigo-300" />
      <div className="max-w-60 text-center sm:text-left">
        <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.045em] text-balance">Four offices, no head office</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted-foreground">Somebody is always awake. Give it a spin.</p>
      </div>
    </section>
  )
}
