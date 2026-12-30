import { ArrowRight, Ellipsis, Plus, Trash2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        <SwankButton variant="primary">Save changes</SwankButton>
        <SwankButton>Preview</SwankButton>
        <SwankButton variant="secondary">Duplicate</SwankButton>
        <SwankButton variant="ghost">Cancel</SwankButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <SwankButton><Plus />Add member</SwankButton>
        <SwankButton variant="primary">Continue<ArrowRight /></SwankButton>
        <SwankButton variant="danger"><Trash2 />Delete</SwankButton>
        <SwankButton variant="ghost" size="icon" aria-label="More"><Ellipsis /></SwankButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <SwankButton variant="primary" loading>Publishing</SwankButton>
        <SwankButton disabled>Not allowed</SwankButton>
      </div>
    </div>
  )
}
