import { Calendar, CreditCard, FileText, Mail, MessageCircle, Sparkles, Table } from "lucide-react"

import { HubFlow } from "@/components/swank/hub-flow"

export default function Demo() {
  return (
    <HubFlow
      center={<Sparkles />}
      left={[
        { label: "Mail", note: "214 a day", icon: <Mail />, color: "#0b84e5" },
        { label: "Chat", note: "9 channels", icon: <MessageCircle />, color: "#0f9d6c" },
        { label: "Documents", note: "1,380 files", icon: <FileText />, color: "#e2622b" },
      ]}
      right={[
        { label: "Calendar", note: "3 booked", icon: <Calendar />, color: "#e0405e" },
        { label: "Payments", note: "$8,420 out", icon: <CreditCard />, color: "#7c4fe0" },
        { label: "Sheets", note: "Synced 9:41", icon: <Table />, color: "#1a8f5a" },
      ]}
    />
  )
}
