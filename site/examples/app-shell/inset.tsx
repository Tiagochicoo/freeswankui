import { ChartColumn, Folder, House, Sparkles } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"

export default function Example() {
  return (
    <AppShell
      variant="inset"
      className="h-80 w-full rounded-xl ring-1 ring-border"
      sidebar={
        <AppSidebar
          className="w-48"
          workspace={{ name: "Acme", mark: <Sparkles />, tint: "bg-indigo-600" }}
          active="Reports"
          sections={[{ items: [{ label: "Home", icon: House, tint: "bg-orange-500" }, { label: "Projects", icon: Folder, tint: "bg-blue-500", badge: 3 }, { label: "Reports", icon: ChartColumn, tint: "bg-emerald-600" }] }]}
        />
      }
      title={<Breadcrumb items={["Acme", "Reports"]} />}
    >
      <p className="p-6 text-muted-foreground">Page content</p>
    </AppShell>
  )
}
