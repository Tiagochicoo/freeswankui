import * as React from "react"
import { ArrowRight, Ellipsis, Plus, Trash2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"

export default function Demo() {
  const [busy, setBusy] = React.useState(true)
  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setBusy(false), 6000)
    return () => clearTimeout(timer)
  }, [busy])
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <SwankButton size="lg" variant="primary">
          Continue
          <ArrowRight />
        </SwankButton>
        <SwankButton size="lg">
          <Plus />
          Add member
        </SwankButton>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <SwankButton variant="primary">Save changes</SwankButton>
        <SwankButton>Preview</SwankButton>
        <SwankButton variant="secondary">Duplicate</SwankButton>
        <SwankButton variant="ghost">Cancel</SwankButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <SwankButton variant="primary" loading={busy} onClick={() => setBusy(true)}>
          {busy ? "Publishing" : "Publish"}
        </SwankButton>
        <SwankButton variant="danger">
          <Trash2 />
          Delete
        </SwankButton>
        <SwankButton disabled>Not allowed</SwankButton>
        <SwankButton variant="ghost" size="icon" aria-label="More">
          <Ellipsis />
        </SwankButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <SwankButton size="sm" variant="primary">Reply</SwankButton>
        <SwankButton size="sm">Forward</SwankButton>
        <SwankButton size="sm" variant="secondary">Snooze</SwankButton>
      </div>
    </div>
  )
}
