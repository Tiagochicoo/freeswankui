import * as React from "react"
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from "lucide-react"

import { ToggleGroup } from "@/components/swank/toggle-group"
import { cn } from "@/lib/utils"

export default function Demo() {
  const [style, setStyle] = React.useState(["bold"])
  const [side, setSide] = React.useState(["left"])
  const [topics, setTopics] = React.useState(["Design", "Hiring"])
  return (
    <div className="w-full max-w-sm divide-y divide-border/70 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="p-4">
        <div className="flex gap-2">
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
            label="Alignment"
            value={side}
            onValueChange={(next) => next.length && setSide(next)}
            options={[
              { value: "left", label: "Left", icon: <AlignLeft /> },
              { value: "center", label: "Center", icon: <AlignCenter /> },
              { value: "right", label: "Right", icon: <AlignRight /> },
            ]}
          />
        </div>
        <p
          className={cn(
            "mt-4 text-base leading-6",
            style.includes("bold") && "font-semibold",
            style.includes("italic") && "italic",
            style.includes("underline") && "underline underline-offset-4",
            { center: "text-center", right: "text-right" }[side[0]]
          )}
        >
          The market opens at nine.
        </p>
      </div>
      <div className="p-4">
        <p className="mb-2.5 font-medium">Topics you follow</p>
        <ToggleGroup
          label="Topics"
          multiple
          appearance="chips"
          value={topics}
          onValueChange={setTopics}
          options={["Design", "Engineering", "Hiring", "Finance"].map((name) => ({ value: name, label: name }))}
        />
      </div>
    </div>
  )
}
