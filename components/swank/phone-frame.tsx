import * as React from "react"

import { cn } from "@/lib/utils"

/** A phone around a screenshot or a live screen. */
export function PhoneFrame({ turn = 0, className, children, ...props }: React.ComponentProps<"div"> & { turn?: number }) {
  return (
    <div className={cn("w-56 [perspective:1100px]", className)} {...props}>
      <div
        className="relative aspect-[9/19] rounded-[2.4rem] bg-zinc-900 p-2 shadow-2xl shadow-black/25 ring-1 ring-zinc-700 [transform:rotateY(var(--swank-turn))_rotateX(4deg)] transition-transform duration-700 ease-[cubic-bezier(0.2,0.9,0.3,1)] hover:[transform:none] motion-reduce:transition-none dark:ring-zinc-600"
        style={{ "--swank-turn": `${turn}deg` } as React.CSSProperties}
      >
        <span aria-hidden className="absolute top-24 -left-[3px] h-10 w-[3px] rounded-l bg-zinc-700" />
        <span aria-hidden className="absolute top-28 -right-[3px] h-14 w-[3px] rounded-r bg-zinc-700" />
        <div className="relative size-full overflow-hidden rounded-[1.95rem] bg-background">
          {children}
          <span aria-hidden className="absolute top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-full bg-zinc-900" />
        </div>
      </div>
    </div>
  )
}
