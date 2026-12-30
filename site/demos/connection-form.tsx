import * as React from "react"
import { Store } from "lucide-react"

import { ConnectionForm } from "@/components/swank/connection-form"

export default function Demo() {
  const [value, setValue] = React.useState({ enabled: true, apiKey: "demo-key-1234", site: "shop.mosswood.example", zone: "Lisbon" })
  return <ConnectionForm className="max-w-sm" name="Online store" icon={<Store />} value={value} onSave={setValue} />
}
