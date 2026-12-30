import * as React from "react"
import { CalendarDays, Folder, Mail, MessagesSquare } from "lucide-react"

import { IntegrationPicker } from "@/components/swank/integration-picker"

export default function Demo() {
  const [connected, setConnected] = React.useState(["mail"])
  return (
    <IntegrationPicker
      className="max-w-2xl"
      connected={connected}
      onToggle={(id) => setConnected(connected.includes(id) ? connected.filter((c) => c !== id) : [...connected, id])}
      items={[
        {
          id: "mail",
          name: "Mail",
          group: "Communication",
          icon: <Mail />,
          summary: "Read and answer the messages you choose.",
          can: ["Read new messages", "Write drafts for you"],
        },
        {
          id: "chat",
          name: "Team chat",
          group: "Communication",
          icon: <MessagesSquare />,
          summary: "Ask questions and get updates in a channel.",
          can: ["Post updates", "Answer mentions"],
        },
        {
          id: "calendar",
          name: "Calendar",
          group: "Planning",
          icon: <CalendarDays />,
          summary: "Find free time and book meetings.",
          can: ["See when you are free", "Add events"],
        },
        {
          id: "files",
          name: "Files",
          group: "Planning",
          icon: <Folder />,
          summary: "Search and quote your documents.",
          can: ["Search file names", "Read files you share"],
        },
      ]}
    />
  )
}
