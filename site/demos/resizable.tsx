import * as React from "react"

import { Resizable } from "@/components/swank/resizable"
import { TreeView } from "@/components/swank/tree-view"

const code: [string, string][][] = [
  [["export function ", "text-violet-700 dark:text-violet-400"], ["total", "text-blue-700 dark:text-blue-400"], ["(items) {", ""]],
  [["  return ", "text-violet-700 dark:text-violet-400"], ["items.reduce(", ""]],
  [["    (sum, item) => sum + item.price,", ""]],
  [["    0", "text-amber-700 dark:text-amber-400"]],
  [["  )", ""]],
  [["}", ""]],
]

export default function Demo() {
  const [file, setFile] = React.useState("total.ts")
  return (
    <Resizable collapsible defaultSize={34} className="h-72 max-sm:h-112 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="p-1.5">
        <p className="px-2 pt-1.5 pb-2 text-xs text-muted-foreground">Files</p>
        <TreeView
          label="Files"
          selected={file}
          onSelect={(item) => setFile(item.id)}
          defaultOpen={["cart"]}
          items={[
            { id: "cart", label: "cart", items: [{ id: "total.ts", label: "total.ts" }, { id: "cart.tsx", label: "cart.tsx" }] },
            { id: "notes.md", label: "notes.md" },
          ]}
        />
      </div>
      <Resizable orientation="vertical" defaultSize={64}>
        <div className="p-3.5">
          <p className="mb-2.5 text-xs text-muted-foreground">{file}</p>
          <ol className="font-mono text-xs leading-5 whitespace-pre">
            {code.map((line, i) => (
              <li key={i} className="flex gap-4">
                <span aria-hidden className="w-3 text-right text-muted-foreground/60 tabular-nums">{i + 1}</span>
                <code>{line.map(([text, tone]) => <span key={text} className={tone}>{text}</span>)}</code>
              </li>
            ))}
          </ol>
        </div>
        <div className="h-full bg-muted/40 p-3.5 font-mono text-xs leading-5">
          <p className="text-muted-foreground">$ npm test</p>
          <p className="text-emerald-700 dark:text-emerald-400">✓ 14 tests passed in 0.8 s</p>
        </div>
      </Resizable>
    </Resizable>
  )
}
