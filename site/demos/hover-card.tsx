import { SwankAvatar } from "@/components/swank/avatar"
import { HoverCard } from "@/components/swank/hover-card"

export default function Demo() {
  return (
    <p className="max-w-64 text-[13px] leading-6">
      The brief was written by{" "}
      <HoverCard
        href="#mina"
        card={
          <span className="flex gap-3">
            <SwankAvatar name="Mina Okoye" className="size-9 text-xs" />
            <span>
              <span className="block font-semibold">Mina Okoye</span>
              <span className="block text-muted-foreground">Leads design at Harbor Studio. Usually replies within an hour.</span>
            </span>
          </span>
        }
      >
        Mina Okoye
      </HoverCard>{" "}
      and reviewed by the team on Monday.
    </p>
  )
}
