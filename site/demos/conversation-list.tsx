import * as React from "react"
import { Mail, MessageSquare } from "lucide-react"

import { ConversationList } from "@/components/swank/conversation-list"

export default function Demo() {
  const [open, setOpen] = React.useState("2")
  return (
    <ConversationList
      className="max-w-xs overflow-hidden rounded-xl bg-card ring-1 ring-border"
      selected={open}
      onSelect={setOpen}
      items={[
        {
          id: "1",
          name: "Emeka Obi",
          subject: "A tour for the meteor shower",
          when: "9:40",
          status: "New",
          tone: "violet",
          pinned: true,
          unread: true,
          source: { label: "Email", icon: <Mail /> },
        },
        {
          id: "2",
          name: "Greta Holm",
          subject: "The big telescope is stuck",
          when: "9:12",
          status: "To answer",
          tone: "blue",
          source: { label: "Chat", icon: <MessageSquare /> },
        },
        {
          id: "3",
          name: "Mateo Cruz",
          subject: "Red flashlights are back",
          when: "Yesterday",
          status: "Done",
          source: { label: "Email", icon: <Mail /> },
        },
      ]}
    />
  )
}
