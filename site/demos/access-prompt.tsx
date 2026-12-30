import { CalendarDays } from "lucide-react"

import { AccessPrompt } from "@/components/swank/access-prompt"

export default function Demo() {
  return (
    <AccessPrompt
      className="w-full max-w-md"
      agent="Finch"
      right="Read your calendar"
      icon={<CalendarDays />}
      why="It needs a free slot for the call with Julia Stone."
      will={["See when you are busy next week"]}
      wont={["It cannot see titles or guests", "It cannot add or change events"]}
    />
  )
}
