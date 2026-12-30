import { CalendarDays, Folder, Globe, Mail, Phone, Search } from "lucide-react"

import { ToolAccessMap } from "@/components/swank/tool-access-map"

export default function Demo() {
  return (
    <ToolAccessMap
      className="max-w-xl"
      onReplay={() => {}}
      agent="Finch"
      tools={[
        {
          id: "1",
          label: "Search",
          icon: <Search />,
          state: "used",
          calls: [
            { id: "a", text: "flour mills near Porto" },
            { id: "b", text: "organic flour price" },
          ],
        },
        { id: "2", label: "Files", icon: <Folder />, state: "active", calls: [{ id: "c", text: "Open price-list.csv" }] },
        { id: "3", label: "Mail", icon: <Mail />, state: "failed", calls: [{ id: "d", text: "Send to Cedar Mill", failed: true }] },
        { id: "4", label: "Calendar", icon: <CalendarDays />, state: "unused", calls: [] },
        { id: "5", label: "Browser", icon: <Globe />, state: "used", calls: [{ id: "e", text: "Read cedarmill.example" }] },
        { id: "6", label: "Phone", icon: <Phone />, state: "unused", calls: [] },
      ]}
    />
  )
}
