import * as React from "react"

import { LaunchChecklist } from "@/components/swank/launch-checklist"

export default function Demo() {
  const [done, setDone] = React.useState(["a", "b", "c"])
  return (
    <LaunchChecklist
      title="Set up your store"
      done={done}
      onToggle={(id) => setDone(done.includes(id) ? done.filter((d) => d !== id) : [...done, id])}
      groups={[
        {
          title: "Your details",
          tasks: [
            { id: "a", label: "Add a store name" },
            { id: "b", label: "Upload a logo" },
          ],
        },
        {
          title: "Products",
          tasks: [
            { id: "c", label: "Add a first product" },
            { id: "d", label: "Set shipping rates" },
            { id: "e", label: "Choose a tax region" },
          ],
        },
        {
          title: "Go live",
          tasks: [
            { id: "f", label: "Connect a domain" },
            { id: "g", label: "Place a test order" },
          ],
        },
      ]}
    />
  )
}
