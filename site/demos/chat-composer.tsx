import * as React from "react"
import { CalendarDays, Folder, Mail } from "lucide-react"

import { ChatComposer } from "@/components/swank/chat-composer"

export default function Demo() {
  const [apps, setApps] = React.useState([
    { name: "Mail", icon: <Mail />, on: true },
    { name: "Calendar", icon: <CalendarDays />, on: true },
    { name: "Files", icon: <Folder />, on: false },
  ])
  const [sent, setSent] = React.useState<string>()
  return (
    <div className="w-full max-w-lg">
      <ChatComposer
        models={[
          { name: "Balanced", detail: "For everyday work", speed: 4, quality: 4, cost: 3 },
          { name: "Deep", detail: "For hard questions", speed: 2, quality: 5, cost: 5 },
          { name: "Quick", detail: "For short answers", speed: 5, quality: 3, cost: 1 },
        ]}
        apps={apps}
        onAppChange={(name, on) => setApps(apps.map((app) => (app.name === name ? { ...app, on } : app)))}
        onSend={(message) => setSent(message.text)}
      />
      <p role="status" className="mt-3 h-5 text-center text-[13px] text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </p>
    </div>
  )
}
