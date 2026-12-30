import * as React from "react"

import { ProgressTracker } from "@/components/swank/progress-tracker"

export default function Example() {
  const [done, setDone] = React.useState(["name", "logo", "product"])
  return (
    <ProgressTracker
      title="Set up your store"
      progress="percent"
      done={done}
      onToggle={(id) => setDone(done.includes(id) ? done.filter((d) => d !== id) : [...done, id])}
      groups={[
        {
          title: "Your details",
          steps: [
            { id: "name", label: "Add a store name" },
            { id: "logo", label: "Upload a logo" },
          ],
        },
        {
          title: "Products",
          steps: [
            { id: "product", label: "Add a first product" },
            { id: "shipping", label: "Set shipping rates" },
            { id: "tax", label: "Choose a tax region" },
          ],
        },
        {
          title: "Go live",
          steps: [
            { id: "domain", label: "Connect a domain" },
            { id: "order", label: "Place a test order" },
          ],
        },
      ]}
    />
  )
}
