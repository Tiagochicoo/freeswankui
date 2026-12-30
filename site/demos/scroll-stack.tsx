import { ScrollStack } from "@/components/swank/scroll-stack"

const steps = [
  { title: "Collect", text: "Drop in receipts from anywhere.", color: "bg-sky-500" },
  { title: "Sort", text: "Each one lands in the right month.", color: "bg-violet-500" },
  { title: "Check", text: "Odd amounts are flagged for you.", color: "bg-rose-500" },
  { title: "Close", text: "The month is done before lunch.", color: "bg-amber-500" },
]

export default function Demo() {
  return (
    <div tabIndex={0} aria-label="Steps" role="region" className="h-80 w-full max-w-lg overflow-y-auto rounded-2xl p-5 ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <ScrollStack top={8}>
        {steps.map((step) => (
          <section key={step.title} className={`flex h-52 flex-col justify-end rounded-2xl p-6 text-white shadow-lg ${step.color}`}>
            <h3 className="text-3xl font-semibold tracking-tight">{step.title}</h3>
            <p className="text-white/90">{step.text}</p>
          </section>
        ))}
      </ScrollStack>
      <div className="h-24" />
    </div>
  )
}
