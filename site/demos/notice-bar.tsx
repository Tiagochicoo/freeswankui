import * as React from "react"
import { Snowflake } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { NoticeBar } from "@/components/swank/notice-bar"

export default function Demo() {
  const [open, setOpen] = React.useState(true)
  return open ? (
    <NoticeBar
      tag={
        <>
          <Snowflake />
          Winter hours
        </>
      }
      tone="blue"
      action={<SwankButton size="sm">See the calendar</SwankButton>}
      onClose={() => setOpen(false)}
    >
      <strong>The workshop closes at 16:00</strong> until the end of February.
    </NoticeBar>
  ) : (
    <SwankButton onClick={() => setOpen(true)}>Show the notice</SwankButton>
  )
}
