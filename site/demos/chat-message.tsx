import * as React from "react"
import { Compass, ThumbsDown, ThumbsUp } from "lucide-react"

import { ChatMessage } from "@/components/swank/chat-message"
import { IconButton } from "@/components/swank/icon-button"

const answer = "Two mills can deliver before Friday. Cedar Mill costs less per bag, and River Mill arrives a day earlier."

export default function Demo() {
  const [question, setQuestion] = React.useState("Which mill can get us flour before Friday?")
  const [vote, setVote] = React.useState<"up" | "down">()
  return (
    <div className="w-full max-w-lg space-y-4">
      <ChatMessage from="user" time="10:42" copyText={question} onEdit={setQuestion}>
        {question}
      </ChatMessage>
      <ChatMessage
        from="assistant"
        name="Finch"
        time="10:42"
        avatar={<span className="flex size-6 items-center justify-center rounded-lg bg-linear-to-b from-indigo-500 to-indigo-700 text-white shadow-sm inset-shadow-[0_1px_0_rgb(255_255_255/0.25)]"><Compass className="size-3.5" /></span>}
        copyText={answer}
        actions={
          <>
            <IconButton label="Good answer" pressed={vote === "up"} onClick={() => setVote(vote === "up" ? undefined : "up")}><ThumbsUp /></IconButton>
            <IconButton label="Bad answer" pressed={vote === "down"} onClick={() => setVote(vote === "down" ? undefined : "down")}><ThumbsDown /></IconButton>
          </>
        }
      >
        <p>Two mills can deliver before Friday:</p>
        <table>
          <thead><tr><th>Mill</th><th>Arrives</th><th>Per bag</th></tr></thead>
          <tbody>
            <tr><td>Cedar Mill</td><td>Thursday</td><td>$18.40</td></tr>
            <tr><td>River Mill</td><td>Wednesday</td><td>$21.10</td></tr>
          </tbody>
        </table>
        <p>I would take <strong>Cedar Mill</strong>. You have two days of flour left, so Thursday is early enough.</p>
      </ChatMessage>
    </div>
  )
}
