import { Inbox, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { EmptyState } from "@/components/swank/empty-state"

export default function Demo() {
  return (
    <EmptyState
      framed
      icon={<Inbox />}
      title="No requests yet"
      description="Requests from your customers show up here as they come in."
      action={
        <SwankButton variant="primary">
          <Plus />
          Connect an inbox
        </SwankButton>
      }
      className="w-full max-w-sm"
    />
  )
}
