import * as React from "react"
import { Globe, Lock, Users } from "lucide-react"

import { Select } from "@/components/swank/select"

export default function Demo() {
  const [value, setValue] = React.useState("team")
  return (
    <Select
      className="max-w-xs"
      label="Who can see this"
      hint="You can change this later."
      value={value}
      onValueChange={setValue}
      options={[
        { value: "me", label: "Only you", description: "Private draft", icon: <Lock /> },
        { value: "team", label: "Your team", description: "Everyone in Studio Mosswood", icon: <Users /> },
        { value: "web", label: "Anyone with the link", description: "No sign-in needed", icon: <Globe /> },
      ]}
    />
  )
}
