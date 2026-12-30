import * as React from "react"

import { TagInput } from "@/components/swank/tag-input"

export default function Demo() {
  const [value, setValue] = React.useState(["ana@mosswood.example", "idris@mosswood.example"])
  return (
    <TagInput
      className="max-w-sm"
      label="Invite people"
      hint="Press Enter after each address, or paste a list."
      value={value}
      onValueChange={setValue}
      validate={(tag) => (tag.includes("@") ? undefined : `"${tag}" is not an email address.`)}
    />
  )
}
