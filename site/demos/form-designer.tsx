import * as React from "react"

import { type FormDesign, FormDesigner } from "@/components/swank/blocks/form-designer"

export default function Demo() {
  const [design, setDesign] = React.useState<FormDesign>({
    title: "Join the choir",
    questions: [
      { id: "name", type: "text", label: "What should we call you?", required: true },
      {
        id: "voice",
        type: "choice",
        label: "Where do you sing?",
        hint: "A guess is fine.",
        options: ["High", "Middle", "Low", "No idea"],
        required: true,
      },
      { id: "from", type: "date", label: "First evening you can come" },
      { id: "read", type: "yesno", label: "I can read music" },
    ],
  })
  return <FormDesigner value={design} onValueChange={setDesign} />
}
