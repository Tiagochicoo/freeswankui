import { ScrollTrace, type TraceStep } from "@/components/swank/scroll-trace"

const steps: TraceStep[] = [
  {
    id: "clay",
    mark: "Monday",
    title: "The clay rests",
    content: "Fresh clay is kneaded until there is no air left in it. Then it waits for a day under a damp cloth.",
  },
  {
    id: "wheel",
    mark: "Tuesday",
    title: "A bowl takes shape",
    content: "Each bowl gets about six minutes on the wheel. The walls end up as thin as a coin.",
  },
  {
    id: "kiln",
    mark: "Thursday",
    title: "Into the fire",
    content: "The kiln climbs to a thousand degrees overnight, and needs another day to cool down.",
  },
  {
    id: "glaze",
    mark: "Saturday",
    title: "Color at last",
    content: "Two coats of glaze go on by hand. What looks gray and dull turns into a deep blue.",
  },
  { id: "shelf", mark: "Sunday", title: "Ready for your table", content: "We tap every bowl once. A clear ring means it has no cracks." },
]

export default function Demo() {
  return (
    <div
      tabIndex={0}
      aria-label="How a bowl is made"
      role="region"
      className="h-96 w-full max-w-lg overflow-y-auto rounded-2xl bg-background p-6 ring-1 ring-border/70 outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ScrollTrace steps={steps} />
    </div>
  )
}
