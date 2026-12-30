import * as React from "react"

import { SwankButton } from "@/components/swank/button"

export default function Example() {
  const [saving, setSaving] = React.useState(false)
  React.useEffect(() => {
    if (!saving) return
    const timer = setTimeout(() => setSaving(false), 2500)
    return () => clearTimeout(timer)
  }, [saving])
  return (
    <SwankButton variant="primary" loading={saving} onClick={() => setSaving(true)}>
      {saving ? "Saving changes" : "Save changes"}
    </SwankButton>
  )
}
