import { ActionLink } from "@/components/swank/action-link"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ActionLink href="#plans" arrow>
        See the plans
      </ActionLink>
      <ActionLink href="#tour" tone="outline">
        Take the tour
      </ActionLink>
      <ActionLink href="#more" tone="plain" arrow>
        Read more
      </ActionLink>
    </div>
  )
}
