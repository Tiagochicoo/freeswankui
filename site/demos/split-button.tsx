import * as React from "react"
import { CalendarClock, FileText, FlaskConical, Play, Save, Send, Square } from "lucide-react"

import { SplitButton } from "@/components/swank/split-button"

export default function Demo() {
  const [last, setLast] = React.useState("Not sent yet")
  const [busy, setBusy] = React.useState(false)
  const test = (text: string) => {
    setBusy(true)
    setLast(text)
    setTimeout(() => {
      setBusy(false)
      setLast("Test passed, 14 of 14")
    }, 1600)
  }
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="flex gap-3 p-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-700 dark:text-brand-400">
          <FileText aria-hidden className="size-4" />
        </span>
        <div className="min-w-0 leading-5">
          <p className="truncate font-medium">January newsletter</p>
          <p role="status" className="text-muted-foreground tabular-nums">
            2,140 readers. {last}.
          </p>
        </div>
      </div>
      <div className="flex justify-end gap-2 rounded-b-2xl border-t border-border/70 bg-muted/40 p-3">
        <SplitButton
          loading={busy}
          menuLabel="More ways to test"
          onClick={() => test("Testing")}
          items={[
            { label: "Test with old data", icon: <FlaskConical />, onSelect: () => test("Testing with old data") },
            { label: "Stop after this step", icon: <Square />, onSelect: () => setLast("Stops after this step") },
          ]}
        >
          <Play />
          Test
        </SplitButton>
        <SplitButton
          variant="primary"
          menuLabel="More ways to send"
          onClick={() => setLast("Sent now")}
          items={[
            { label: "Send in the morning", icon: <CalendarClock />, onSelect: () => setLast("Goes out at 8:00") },
            { label: "Save for later", icon: <Save />, onSelect: () => setLast("Saved") },
          ]}
        >
          <Send />
          Send
        </SplitButton>
      </div>
    </div>
  )
}
