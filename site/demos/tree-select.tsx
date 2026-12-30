import * as React from "react"

import { TreeSelect } from "@/components/swank/tree-select"

export default function Demo() {
  const [areas, setAreas] = React.useState(["lisbon", "porto", "faro", "lyon"])
  const [shelf, setShelf] = React.useState(["poetry"])
  return (
    <div className="w-full max-w-xs space-y-4">
      <TreeSelect
        label="Delivery areas"
        value={areas}
        onValueChange={setAreas}
        defaultOpen={["eu", "fr"]}
        hint="Orders from other places are turned away."
        options={[
          {
            value: "eu",
            label: "Europe",
            options: [
              {
                value: "pt",
                label: "Portugal",
                options: [
                  { value: "lisbon", label: "Lisbon" },
                  { value: "porto", label: "Porto" },
                  { value: "faro", label: "Faro" },
                ],
              },
              {
                value: "fr",
                label: "France",
                options: [
                  { value: "lyon", label: "Lyon" },
                  { value: "nantes", label: "Nantes" },
                  { value: "lille", label: "Lille" },
                ],
              },
            ],
          },
          {
            value: "sa",
            label: "South America",
            options: [
              { value: "quito", label: "Quito" },
              { value: "lima", label: "Lima" },
            ],
          },
        ]}
      />
      <TreeSelect
        label="Shelf"
        single
        value={shelf}
        onValueChange={setShelf}
        defaultOpen={["books"]}
        options={[
          {
            value: "books",
            label: "Books",
            options: [
              { value: "poetry", label: "Poetry" },
              { value: "travel", label: "Travel" },
            ],
          },
          {
            value: "records",
            label: "Records",
            options: [
              { value: "jazz", label: "Jazz" },
              { value: "folk", label: "Folk" },
            ],
          },
        ]}
      />
    </div>
  )
}
