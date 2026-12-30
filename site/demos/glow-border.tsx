import * as React from "react"
import { FileArchive } from "lucide-react"

import { GlowBorder } from "@/components/swank/glow-border"
import { useEvery } from "@/components/swank/letters"

const total = 1204

export default function Demo() {
  const [done, setDone] = React.useState(742)
  useEvery(140, true, () => setDone((now) => (now >= total ? 0 : Math.min(total, now + 3))))
  return (
    <GlowBorder className="w-full max-w-sm">
      <div className="p-5">
        <div className="flex gap-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted shadow-[inset_0_0_0_1px_var(--border)]"><FileArchive aria-hidden className="size-5" /></span>
          <div>
            <h3 className="text-base leading-tight font-semibold tracking-tight">Your export is on its way</h3>
            <p className="mt-1 text-sm text-muted-foreground">You can close this window and we will send you a note.</p>
          </div>
        </div>
        <div role="progressbar" aria-label="Export" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-foreground" style={{ width: `${(done / total) * 100}%` }} />
        </div>
        <p className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums"><span>{done.toLocaleString("en-US")} of {total.toLocaleString("en-US")} files</span><span>{Math.round((done / total) * 100)}%</span></p>
      </div>
    </GlowBorder>
  )
}
