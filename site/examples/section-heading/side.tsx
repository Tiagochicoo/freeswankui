import { ActionLink } from "@/components/swank/action-link"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Example() {
  return (
    <SectionHeading
      size="sm"
      align="left"
      label="From the journal"
      title="What we learned this winter"
      action={
        <ActionLink href="#journal" tone="plain" arrow>
          All stories
        </ActionLink>
      }
    >
      Three short stories about singing in cold rooms.
    </SectionHeading>
  )
}
