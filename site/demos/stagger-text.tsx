import { StaggerText } from "@/components/swank/stagger-text"

export default function Demo() {
  return (
    <div className="space-y-5 text-center font-semibold tracking-[-0.04em]">
      <StaggerText text="Bread takes its time" className="text-4xl sm:text-5xl" />
      <br />
      <StaggerText text="Mix, rest, fold and bake" by="word" from="blur" className="text-2xl text-muted-foreground" />
    </div>
  )
}
