import * as React from "react"
import { Hourglass } from "lucide-react"

import { NoticeBar } from "@/components/swank/notice-bar"
import { PromptComposer } from "@/components/swank/prompt-composer"

export default function Example() {
  const [open, setOpen] = React.useState(true)
  return (
    <NoticeBar
      className="max-w-md"
      tone="amber"
      icon={<Hourglass />}
      open={open}
      action={{ label: "Get more", onClick: () => {} }}
      onClose={() => setOpen(false)}
      attachTo={<PromptComposer placeholder="Ask about your garden" onSend={() => setOpen(true)} />}
    >
      12 questions left this month.
    </NoticeBar>
  )
}
