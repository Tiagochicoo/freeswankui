import { Share } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Popover } from "@/components/swank/popover"

export default function Demo() {
  return (
    <Popover
      label="Share project"
      trigger={
        <>
          <Share />
          Share
        </>
      }
      placement="bottom-center"
      title="Share this project"
      description="Anyone with the link can view it."
    >
      {(close) => (
        <div className="mt-3 flex items-center gap-2">
          <code className="min-w-0 flex-1 truncate rounded-lg bg-muted px-2.5 py-1.5 font-mono text-xs">example.com/p/harbor</code>
          <SwankButton variant="primary" onClick={close}>
            Copy
          </SwankButton>
        </div>
      )}
    </Popover>
  )
}
