import * as React from "react"

import { cn } from "@/lib/utils"
import { build, type Preset } from "./theme.ts"

/** A starting theme drawn as a tiny app, light on the left and dark on the right. */
export function ThemeCard({ preset, active, className, ...props }: React.ComponentProps<"button"> & { preset: Preset; active: boolean }) {
  const { swatch } = React.useMemo(() => build(preset.theme), [preset])
  const round = preset.theme.radius * 9
  return (
    <button
      type="button"
      aria-pressed={active}
      title={preset.about}
      className={cn("group cursor-pointer rounded-xl text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
      {...props}
    >
      <span aria-hidden className={cn("flex h-16 overflow-hidden rounded-xl ring-1 ring-border transition-shadow duration-150 group-hover:ring-foreground/30", active && "ring-2 ring-foreground group-hover:ring-foreground")}>
        {(["light", "dark"] as const).map((mode) => {
          const c = swatch[mode]
          return (
            <span key={mode} className="flex flex-1 items-end p-2 pb-0" style={{ background: c.page }}>
              <span className="block w-full space-y-1.5 p-1.5 pb-2" style={{ background: c.card, borderRadius: `${round}px ${round}px 0 0`, boxShadow: `0 0 0 1px ${c.line}` }}>
                <span className="flex items-end gap-[3px]">
                  {[7, 12, 9, 15].map((height, i) => <span key={i} className="flex-1" style={{ height, background: c.accent, opacity: i === 3 ? 1 : 0.4, borderRadius: Math.min(2, round) }} />)}
                </span>
                <span className="block h-2.5" style={{ background: c.main, borderRadius: Math.min(5, round * 0.7) }} />
              </span>
            </span>
          )
        })}
      </span>
      <span className={cn("mt-1.5 block px-0.5 text-[13px] font-medium", !active && "text-muted-foreground group-hover:text-foreground")}>{preset.name}</span>
    </button>
  )
}
