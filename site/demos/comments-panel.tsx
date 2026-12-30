import * as React from "react"

import { CommentsPanel, type PanelComment } from "@/components/swank/comments-panel"

export default function Demo() {
  const [comments, setComments] = React.useState<PanelComment[]>([
    {
      id: "1",
      author: "Ana Beck",
      time: "2h",
      on: "We help small teams move fast",
      body: "This line says very little. Can we name what the product does?",
    },
    {
      id: "2",
      author: "Quill",
      agent: true,
      time: "1h",
      body: "I suggested three shorter versions in the doc. @Ana the second one is closest to your brief.",
    },
    { id: "3", author: "Omar Haddad", time: "Mon", resolved: true, body: "Link in the footer was broken." },
  ])
  return (
    <CommentsPanel
      className="max-w-sm"
      comments={comments}
      commands={[
        { name: "/edit", hint: "Ask the agent to change the text" },
        { name: "/explain", hint: "Ask why it was written this way" },
      ]}
      onResolve={(id, resolved) => setComments(comments.map((c) => (c.id === id ? { ...c, resolved } : c)))}
      onSend={(body) => setComments([...comments, { id: crypto.randomUUID(), author: "Mina Okoye", time: "now", body }])}
    />
  )
}
