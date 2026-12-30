import * as React from "react"
import { CalendarDays, Folder, Mail } from "lucide-react"

import { ChatComposer } from "@/components/swank/chat-composer"

const files = [new File(["x".repeat(48200)], "supplier-prices.csv", { type: "text/csv" })]

export default function Demo() {
  const [apps, setApps] = React.useState([
    { name: "Mail", icon: <Mail />, on: true },
    { name: "Calendar", icon: <CalendarDays />, on: true },
    { name: "Files", icon: <Folder />, on: false },
  ])
  const [sent, setSent] = React.useState<string>()
  const [busy, setBusy] = React.useState(false)
  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setBusy(false), 5000)
    return () => clearTimeout(timer)
  }, [busy])
  return (
    <div className="w-full max-w-lg">
      <ChatComposer
        defaultFiles={files}
        models={[
          { name: "Balanced", detail: "For everyday work", speed: 4, quality: 4, cost: 3, thinks: true },
          { name: "Deep", detail: "For hard questions", speed: 2, quality: 5, cost: 5, thinks: true },
          { name: "Quick", detail: "For short answers", speed: 5, quality: 3, cost: 1 },
        ]}
        apps={apps}
        onAppChange={(name, on) => setApps(apps.map((app) => (app.name === name ? { ...app, on } : app)))}
        busy={busy}
        onStop={() => setBusy(false)}
        onSend={(message) => {
          setSent(message.text || message.files[0]?.name || "Voice note")
          setBusy(true)
        }}
      />
      <p role="status" className="mt-3 h-5 truncate text-center text-[13px] text-muted-foreground">
        {sent && `${busy ? "Working on" : "Sent"}: ${sent}`}
      </p>
    </div>
  )
}
