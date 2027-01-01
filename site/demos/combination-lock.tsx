import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { CombinationLock } from "@/components/swank/combination-lock"

export default function Demo() {
  const [open, setOpen] = React.useState(false)
  const [round, setRound] = React.useState(0)
  return (
    <div className="flex w-full max-w-sm flex-col items-center pt-10">
      <CombinationLock key={round} code="428" defaultValue="427" onOpen={() => setOpen(true)} />
      <div className="mt-5 flex h-9 items-center gap-3 text-sm">
        {open ? (
          <>
            <span className="font-medium">It is open. Your gift is inside.</span>
            <SwankButton
              size="sm"
              onClick={() => {
                setOpen(false)
                setRound(round + 1)
              }}
            >
              Lock it
            </SwankButton>
          </>
        ) : (
          <span className="text-muted-foreground">Hint: six times seven, then eight</span>
        )}
      </div>
    </div>
  )
}
