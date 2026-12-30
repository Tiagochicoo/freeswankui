import { StaggerText } from "@/components/swank/stagger-text"

export default function Demo() {
  return (
    <div className="space-y-5 text-center font-semibold tracking-[-0.04em]">
      <StaggerText text="Small steps, big days" className="text-4xl sm:text-5xl" />
      <br />
      <StaggerText text="One word after the other" by="word" from="blur" className="text-2xl text-muted-foreground" />
    </div>
  )
}
