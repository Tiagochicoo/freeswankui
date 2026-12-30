import { FocusHighlight } from "@/components/swank/focus-highlight"

export default function Demo() {
  return (
    <FocusHighlight
      text="We write down every decision, so nobody has to ask twice. New people read the last month in an hour and start helping by lunch."
      mark={["write down every decision", "in an hour", "by lunch"]}
      className="max-w-lg text-2xl leading-relaxed font-medium tracking-[-0.02em]"
    />
  )
}
