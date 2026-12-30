import { Folder, House } from "lucide-react"

import { BreadcrumbNav } from "@/components/swank/breadcrumb"

export default function Demo() {
  return (
    <div className="space-y-6">
      <BreadcrumbNav items={[{ label: "Fernway", icon: <House /> }, { label: "Projects" }, { label: "Website" }]} onNavigate={() => {}} />
      <BreadcrumbNav
        items={[
          { label: "Files", icon: <Folder /> },
          { label: "Clients" },
          { label: "2026" },
          { label: "Northfield" },
          { label: "Brand" },
          { label: "Logo drafts" },
        ]}
        onNavigate={() => {}}
      />
    </div>
  )
}
