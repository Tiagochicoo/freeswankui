import * as React from "react"

import { PromptComposer } from "@/components/swank/prompt-composer"

export default function Example() {
  const [busy, setBusy] = React.useState(true)
  return <PromptComposer className="w-full max-w-md" placeholder={busy ? "Writing an answer" : "Send a message"} busy={busy} onStop={() => setBusy(false)} onSend={() => setBusy(true)} />
}
