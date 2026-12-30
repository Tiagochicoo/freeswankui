import { FocusHighlight } from "@/components/swank/focus-highlight"

export default function Demo() {
  return (
    <figure className="w-full max-w-xl py-4">
      <FocusHighlight
        text="We write down every decision, so nobody has to ask twice. New people read the last month in an hour and start helping by lunch."
        mark={["write down every decision", "in an hour", "by lunch"]}
        className="text-2xl leading-[1.5] font-medium tracking-[-0.03em] text-pretty sm:text-[28px]"
      />
      <figcaption className="mt-7 flex items-center gap-3 text-sm">
        <span aria-hidden className="grid size-9 place-items-center rounded-full bg-indigo-500/12 text-[13px] font-semibold text-indigo-700 dark:text-indigo-300">JS</span>
        <span><span className="block font-medium">Julia Stone</span><span className="text-muted-foreground">Runs operations for a team of 60</span></span>
      </figcaption>
    </figure>
  )
}
