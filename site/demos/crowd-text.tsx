import { CrowdText } from "@/components/swank/crowd-text"

const people = [{ name: "Carla", color: "#6366f1" }, { name: "Tom", color: "#f43f5e" }, { name: "Ryo", color: "#10b981" }, { name: "Leela", color: "#f59e0b" }]

export default function Demo() {
  return (
    <section className="flex min-h-88 w-full flex-col items-center justify-center rounded-2xl bg-muted/30 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] [background-size:22px_22px] px-4 text-center ring-1 ring-border">
      <h2><CrowdText text="Draft four" people={people} className="text-6xl leading-none font-semibold tracking-[-0.05em] sm:text-8xl" /></h2>
      <p className="mt-20 text-[15px] text-muted-foreground">Everyone in one file, and nobody saves over anybody.</p>
    </section>
  )
}
