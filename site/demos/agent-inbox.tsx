import * as React from "react"

import { AgentInbox, type InboxTask } from "@/components/swank/agent-inbox"

export default function Demo() {
  const [tasks, setTasks] = React.useState<InboxTask[]>([
    {
      id: "1",
      agent: "Relay",
      title: "Refund order 4817",
      state: "Needs you",
      when: "2 min",
      note: "asks to send $86.40",
      steps: ["Read Tom's message", "Checked the delivery date"],
    },
    {
      id: "2",
      agent: "Scout",
      title: "Compare flour suppliers",
      state: "Working",
      when: "9 min",
      note: "reading page 4 of 9",
      steps: ["Found nine suppliers", "Read three price lists"],
    },
    {
      id: "3",
      agent: "Ledger",
      title: "Import December invoices",
      state: "Failed",
      when: "1 h",
      note: "the bank did not answer",
      steps: ["Opened 41 invoices"],
    },
    {
      id: "4",
      agent: "Quill",
      title: "Write the opening hours post",
      state: "Done",
      when: "3 h",
      note: "posted at 9:30",
      steps: ["Drafted two versions", "You picked the short one"],
    },
  ])
  return (
    <AgentInbox
      className="max-w-2xl"
      tasks={tasks}
      onAction={(id, action) =>
        setTasks(
          tasks.map((task) =>
            task.id === id && action !== "open"
              ? {
                  ...task,
                  state: action === "retry" ? "Working" : "Done",
                  note: action === "reject" ? "you said no" : action === "retry" ? "trying again" : "sent just now",
                }
              : task
          )
        )
      }
    />
  )
}
