import { Calendar, CreditCard, FileText, Mail, MessageCircle, Sparkles, Table } from "lucide-react"

import { HubFlow } from "@/components/swank/hub-flow"

export default function Demo() {
  return (
    <HubFlow
      center={<Sparkles />}
      left={[{ label: "Mail", icon: <Mail /> }, { label: "Chat", icon: <MessageCircle /> }, { label: "Documents", icon: <FileText /> }]}
      right={[{ label: "Calendar", icon: <Calendar /> }, { label: "Payments", icon: <CreditCard /> }, { label: "Sheets", icon: <Table /> }]}
    />
  )
}
