import { ActionLink } from "@/components/swank/action-link"

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div>
        <p className="text-3xl font-semibold tracking-[-0.035em]">Bread, delivered warm</p>
        <p className="mt-2 text-muted-foreground">Two loaves a week, from the oven around the corner.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <ActionLink href="#plans" size="lg" arrow>
            See the plans
          </ActionLink>
          <ActionLink href="#tour" size="lg" tone="outline">
            Take the tour
          </ActionLink>
        </div>
      </div>
      <ActionLink href="#more" tone="plain" arrow>
        Read how we bake
      </ActionLink>
    </div>
  )
}
