import * as React from "react"
import { Bold, Italic, Underline } from "lucide-react"

import { ToggleGroup } from "@/components/swank/toggle-group"

export default function Demo() {
  const [style, setStyle] = React.useState(["bold"])
  const [topics, setTopics] = React.useState(["Design", "Hiring"])
  return (
    <div className="flex flex-col items-center gap-5">
      <ToggleGroup
        label="Text style"
        multiple
        value={style}
        onValueChange={setStyle}
        options={[
          { value: "bold", label: "Bold", icon: <Bold /> },
          { value: "italic", label: "Italic", icon: <Italic /> },
          { value: "underline", label: "Underline", icon: <Underline /> },
        ]}
      />
      <ToggleGroup
        label="Topics"
        multiple
        appearance="chips"
        value={topics}
        onValueChange={setTopics}
        options={["Design", "Engineering", "Hiring", "Finance"].map((name) => ({ value: name, label: name }))}
      />
    </div>
  )
}
