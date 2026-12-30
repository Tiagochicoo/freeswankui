import { ActionLink } from "@/components/swank/action-link"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <SectionHeading
      label="For small choirs"
      title="Rehearse less, sing more"
      action={
        <>
          <ActionLink href="#start">Start with one song</ActionLink>
          <ActionLink href="#listen" tone="outline">
            Listen first
          </ActionLink>
        </>
      }
    >
      Everyone gets their own part to practice at home, at their own speed.
    </SectionHeading>
  )
}
