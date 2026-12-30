import * as React from "react"
import { Hash } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { MentionField, type MentionSource } from "@/components/swank/mention-field"

const people = [
  ["ana", "Ana Beck", "Stage"],
  ["tom", "Tom Reed", "Lights"],
  ["leela", "Leela Varma", "Sound"],
  ["ryo", "Ryo Tanabe", "Tickets"],
  ["julia", "Julia Stone", "Costumes"],
]
const sources: MentionSource[] = [
  {
    trigger: "@",
    label: "Crew",
    options: people.map(([id, label, detail]) => ({ id, label, detail, icon: <SwankAvatar name={label} className="size-6 text-[10px]" /> })),
  },
  {
    trigger: "#",
    label: "Shows",
    options: ["matinee", "opening-night", "school-tour"].map((name) => ({
      id: name,
      label: name,
      icon: <Hash aria-hidden className="size-3.5 text-muted-foreground" />,
    })),
  },
]

export default function Demo() {
  const [text, setText] = React.useState("@Tom Reed the spot on the left flickers. Can we swap it before #opening-night ?")
  const [ids, setIds] = React.useState(["tom", "opening-night"])
  const told = people.filter(([id]) => ids.includes(id)).map(([, name]) => name)
  return (
    <div className="w-full max-w-sm pb-36">
      <MentionField
        label="Note to the crew"
        value={text}
        onValueChange={(next, mentioned) => {
          setText(next)
          setIds(mentioned)
        }}
        sources={sources}
        placeholder="Write a note. Use @ for people and # for shows."
        hint={told.length ? `We will tell ${told.join(", ")}.` : "Nobody gets a message yet."}
      />
    </div>
  )
}
