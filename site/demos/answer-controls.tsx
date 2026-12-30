import * as React from "react"

import { AnswerControls, type RunState } from "@/components/swank/answer-controls"

export default function Demo() {
  const [state, setState] = React.useState<RunState>("running")
  const [queued, setQueued] = React.useState(["Then email the list to Ana"])
  const [note, setNote] = React.useState("")
  return (
    <div className="w-full max-w-md">
      <AnswerControls
        state={state}
        queued={queued}
        onStop={() => setState("stopped")}
        onResume={() => setState("running")}
        onRetry={() => setState("running")}
        onUnqueue={(index) => setQueued(queued.filter((_, i) => i !== index))}
        onSend={(text, now) => {
          if (now) setNote(`Steering: ${text}`)
          else setQueued([...queued, text])
        }}
      />
      <p role="status" className="mt-3 h-5 text-center text-[13px] text-muted-foreground">
        {note}
      </p>
    </div>
  )
}
