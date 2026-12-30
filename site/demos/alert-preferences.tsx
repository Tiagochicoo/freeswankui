import * as React from "react"
import { Mail, MessageCircle, Smartphone } from "lucide-react"

import { AlertPreferences } from "@/components/swank/blocks/alert-preferences"

export default function Demo() {
  const [value, setValue] = React.useState(["reply:mail", "reply:push", "mention:push", "mention:mail", "week:mail", "swap:push"])
  const [quiet, setQuiet] = React.useState({ on: true, from: 22, to: 7 })
  return (
    <AlertPreferences
      value={value}
      onValueChange={setValue}
      quiet={quiet}
      onQuietChange={setQuiet}
      channels={[
        { id: "mail", label: "Mail", icon: <Mail /> },
        { id: "push", label: "Phone", icon: <Smartphone /> },
        { id: "chat", label: "Chat", icon: <MessageCircle /> },
      ]}
      topics={[
        { id: "reply", group: "People", label: "Someone answers you", text: "On a shift, a note or a photo" },
        { id: "mention", group: "People", label: "Someone says your name" },
        { id: "swap", group: "Shifts", label: "A shift is up for swapping", text: "Only shifts you could take" },
        { id: "week", group: "Shifts", label: "Your week is ready", text: "Every Sunday at noon" },
        { id: "login", group: "Safety", label: "A new device signs in", always: true },
      ]}
    />
  )
}
