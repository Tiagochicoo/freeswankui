import { Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <SwankButton size="sm">Small</SwankButton>
      <SwankButton>Medium</SwankButton>
      <SwankButton size="lg">Large</SwankButton>
      <SwankButton size="icon-sm" aria-label="Add"><Plus /></SwankButton>
      <SwankButton size="icon" aria-label="Add"><Plus /></SwankButton>
    </div>
  )
}
