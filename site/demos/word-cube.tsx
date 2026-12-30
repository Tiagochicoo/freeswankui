import { WordCube } from "@/components/swank/word-cube"

export default function Demo() {
  return (
    <section className="flex min-h-88 w-full flex-col items-center justify-center gap-20 py-14 sm:flex-row sm:gap-24">
      <WordCube words={["Kind", "Curious", "Patient", "Bold", "Honest", "Playful"]} size={190} />
      <div className="max-w-64 text-center sm:text-left">
        <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.045em] text-balance">Six things we hire for</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted-foreground">Skills can be taught on the job. These are harder.</p>
      </div>
    </section>
  )
}
