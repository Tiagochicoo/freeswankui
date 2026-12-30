import * as React from "react"

import { TreeView } from "@/components/swank/tree-view"

export default function Demo() {
  const [selected, setSelected] = React.useState("card")
  return (
    <div className="w-full max-w-64 rounded-2xl bg-card p-2 shadow-xs ring-1 ring-border/70">
      <TreeView
        label="Project files"
        selected={selected}
        onSelect={(item) => setSelected(item.id)}
        defaultOpen={["src", "ui"]}
        items={[
          {
            id: "src",
            label: "src",
            items: [
              {
                id: "ui",
                label: "components",
                items: [
                  { id: "card", label: "card.tsx", detail: "M" },
                  { id: "menu", label: "menu.tsx" },
                ],
              },
              { id: "lib", label: "lib", items: [{ id: "utils", label: "utils.ts" }] },
              { id: "app", label: "app.tsx" },
            ],
          },
          { id: "public", label: "public", items: [{ id: "logo", label: "logo.svg" }] },
          { id: "readme", label: "README.md" },
        ]}
      />
    </div>
  )
}
