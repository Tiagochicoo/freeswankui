import * as React from "react"

import { demos } from "../catalog"
import { Boundary } from "../ui"

const names = ["stat-card", "agent-question", "button", "line-chart", "task-card", "badge", "month-grid", "prompt-composer", "switch", "usage-meter", "text-field", "bar-chart", "notice-bar", "slider", "checkbox", "segmented-control", "progress-ring", "action-link", "calendar"]

/** One sheet with a bit of everything, to judge a theme at a glance. */
export function Kit() {
  return (
    <div className="mx-auto max-w-[88rem] p-4 sm:p-8">
      <h1 className="text-3xl font-semibold tracking-[-0.035em]">A bit of everything</h1>
      <p className="mt-1.5 mb-6 text-muted-foreground">Buttons, forms, charts and cards from the library. Try them.</p>
      <div className="gap-5 md:columns-2 xl:columns-3">
        {names.map((name) => {
          const Demo = demos[name]
          return Demo ? (
            <div key={name} className="mb-5 flex break-inside-avoid justify-center p-px [&>*]:max-w-full">
              <Boundary><React.Suspense><Demo /></React.Suspense></Boundary>
            </div>
          ) : null
        })}
      </div>
    </div>
  )
}
