import { SwankButton } from "@/components/swank/button"
import { Panel, PanelHeader } from "@/components/swank/panel"

export default function Example() {
  return (
    <Panel className="w-full max-w-md">
      <PanelHeader title="Devices" description="Where you are signed in" action={<SwankButton size="sm">Sign out all</SwankButton>} />
      <ul className="divide-y divide-border/70 border-t border-border/70 text-[13px]">
        {[["Laptop, Lisbon", "Active now"], ["Phone, Lisbon", "2 hours ago"], ["Tablet, Porto", "Last week"]].map(([device, seen]) => (
          <li key={device} className="flex justify-between px-4 py-3"><span className="font-medium">{device}</span><span className="text-muted-foreground">{seen}</span></li>
        ))}
      </ul>
    </Panel>
  )
}
