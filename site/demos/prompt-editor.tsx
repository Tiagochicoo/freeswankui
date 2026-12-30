import * as React from "react"

import { PromptEditor } from "@/components/swank/prompt-editor"

export default function Demo() {
  const [text, setText] = React.useState("Tell @guest.name that room @room.number is ready. Mention @weather.today if it rains.")
  return (
    <PromptEditor
      className="max-w-sm"
      label="Prompt"
      value={text}
      onValueChange={setText}
      max={500}
      variables={["guest.name", "room.number", "stay.nights"]}
    />
  )
}
