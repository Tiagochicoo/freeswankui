import * as React from "react"
import { Clock, Snowflake, TriangleAlert } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { NoticeBar } from "@/components/swank/notice-bar"
import { PromptComposer } from "@/components/swank/prompt-composer"

export default function Demo() {
  const [open, setOpen] = React.useState([true, true, true])
  const close = (i: number) => () => setOpen(open.map((value, k) => value && k !== i))
  return (
    <div className="flex w-full max-w-2xl flex-col items-center">
      <NoticeBar
        open={open[0]}
        className="mb-3"
        tag={
          <>
            <Snowflake />
            Winter hours
          </>
        }
        tone="blue"
        action={<SwankButton size="sm">See the calendar</SwankButton>}
        onClose={close(0)}
      >
        <strong>The workshop closes at 16:00</strong> until the end of February.
      </NoticeBar>
      <NoticeBar open={open[1]} className="mb-6" tone="amber" icon={<TriangleAlert />} action={{ label: "Update it", onClick: () => {} }} onClose={close(1)}>
        <strong>Your card runs out on January 31.</strong>
      </NoticeBar>
      <NoticeBar
        open={open[2]}
        tone="violet"
        icon={<Clock />}
        onClose={close(2)}
        attachTo={<PromptComposer placeholder="Ask the workshop" onSend={() => setOpen([true, true, true])} />}
      >
        Replies are slower until January 5.
      </NoticeBar>
    </div>
  )
}
