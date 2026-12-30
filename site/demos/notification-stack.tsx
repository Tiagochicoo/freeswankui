import * as React from "react"
import { CloudCheck, CreditCard, MessageSquare } from "lucide-react"

import { type Notice, NotificationStack } from "@/components/swank/notification-stack"

const start: Notice[] = [
  { id: "a", title: "Backup finished", time: "now", body: "All 214 files are saved.", icon: <CloudCheck />, action: "View backup" },
  { id: "b", title: "New comment", time: "5m", body: "Idris replied on the launch plan.", icon: <MessageSquare />, action: "Reply" },
  { id: "c", title: "Card expiring", time: "1h", body: "The card ending in 4021 expires in January.", icon: <CreditCard />, action: "Update card" },
]
export default function Demo() {
  const [notices, setNotices] = React.useState(start)
  return <NotificationStack notices={notices} onDismiss={(id) => setNotices(notices.length > 1 ? notices.filter((n) => n.id !== id) : start)} />
}
