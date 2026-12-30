import * as React from "react"
import { Hourglass } from "lucide-react"

import { AttachedNotice } from "@/components/swank/attached-notice"
import { PromptComposer } from "@/components/swank/prompt-composer"

export default function Demo() {
  const [open, setOpen] = React.useState(true)
  const box = <PromptComposer placeholder="Ask about your garden" onSend={() => setOpen(true)} />
  return (
    <div className="w-full max-w-md">
      {open ? (
        <AttachedNotice
          tone="amber"
          icon={<Hourglass />}
          message="12 questions left this month."
          action={{ label: "Get more", onClick: () => {} }}
          onClose={() => setOpen(false)}
        >
          {box}
        </AttachedNotice>
      ) : (
        box
      )}
    </div>
  )
}
