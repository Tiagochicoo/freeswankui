import * as React from "react"

import { Combobox } from "@/components/swank/combobox"

const people = [
  { value: "ana", label: "Ana Beck", detail: "Product designer", group: "Design" },
  { value: "ryo", label: "Ryo Tanabe", detail: "Brand designer", group: "Design" },
  { value: "idris", label: "Idris Kaplan", detail: "Frontend", group: "Engineering" },
  { value: "julia", label: "Julia Stone", detail: "Backend", group: "Engineering" },
  { value: "leela", label: "Leela Varma", detail: "Mobile", group: "Engineering" },
]
export default function Demo() {
  const [value, setValue] = React.useState(["ana", "idris"])
  const [city, setCity] = React.useState(["Lisbon"])
  return (
    <div className="w-full max-w-xs space-y-5">
      <Combobox label="Reviewers" multiple options={people} value={value} onValueChange={setValue} />
      <Combobox
        label="City"
        options={["Lisbon", "Oslo", "Kyoto", "Austin"].map((name) => ({ value: name, label: name }))}
        value={city}
        onValueChange={setCity}
        onCreate={(text) => setCity([text])}
      />
    </div>
  )
}
