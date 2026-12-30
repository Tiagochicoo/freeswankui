import { MorphText } from "@/components/swank/morph-text"

export default function Demo() {
  return (
    <section className="flex min-h-88 w-full flex-col items-center justify-center px-4 py-8 text-center">
      <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl">
        Made for <br />
        <MorphText words={["designers", "residents", "readers", "traders", "trainers"]} className="text-indigo-600 dark:text-indigo-400" />
      </h2>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">One notebook, five covers. Pick the one that looks like your week.</p>
    </section>
  )
}
