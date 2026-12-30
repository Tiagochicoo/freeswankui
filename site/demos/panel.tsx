import { SwankButton } from "@/components/swank/button"
import { Panel, PanelHeader } from "@/components/swank/panel"

export default function Demo() {
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader title="Storage" description="12 GB of 50 GB used" action={<SwankButton size="sm">Manage</SwankButton>} />
    </Panel>
  )
}
