import * as React from "react"
import { Folder, House, Settings, Sparkles } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"

export default function Demo() {
  const [active, setActive] = React.useState("Home")
  return (
    <AppShell
      className="h-80 w-full rounded-xl ring-1 ring-border"
      sidebar={<AppSidebar workspace={{ name: "Acme", mark: <Sparkles />, tint: "bg-indigo-600" }} active={active} onSelect={setActive} sections={[{ items: [{ label: "Home", icon: House }, { label: "Projects", icon: Folder, items: [{ label: "Website" }, { label: "Mobile app" }] }, { label: "Settings", icon: Settings }] }]} user={{ name: "Mina Okoye", detail: "Owner" }} />}
      title={<Breadcrumb items={["Acme", active]} />}
    >
      <p className="p-6 text-muted-foreground">Page content</p>
    </AppShell>
  )
}
