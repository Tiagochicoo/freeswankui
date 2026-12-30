import * as React from "react"
import { Store } from "lucide-react"

import { IntegrationSettings } from "@/components/swank/integration-settings"

export default function Demo() {
  const [value, setValue] = React.useState({ enabled: true, apiKey: "demo-key-1234", site: "shop.mosswood.example", zone: "Lisbon" })
  return <IntegrationSettings className="max-w-sm" name="Online store" icon={<Store />} value={value} onSave={setValue} />
}
