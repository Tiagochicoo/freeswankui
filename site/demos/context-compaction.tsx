import * as React from "react"

import { ContextCompaction, type ContextTurn } from "@/components/swank/context-compaction"

export default function Demo() {
  const [turns, setTurns] = React.useState<ContextTurn[]>([
    { id: "0", label: "Set the goal", tokens: 6000 },
    { id: "1", label: "Read the brief", tokens: 14000 },
    { id: "2", label: "Opened 6 files", tokens: 31000 },
    { id: "3", label: "Ran the tests", tokens: 12000 },
  ])
  const names = ["Edited the cart", "Read the error log", "Asked for a second look", "Searched the docs", "Ran the tests"]
  const compact = () =>
    setTurns((old) => [{ id: crypto.randomUUID(), label: "Goal, files touched, open questions", tokens: 9000, summary: true }, ...old.slice(-1)])
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (turns.reduce((s, t) => s + t.tokens, 0) > 85000) compact()
      else setTurns([...turns, { id: crypto.randomUUID(), label: names[turns.length % 5], tokens: 8000 + (turns.length % 4) * 4500 }])
    }, 1800)
    return () => clearTimeout(timer)
  }, [turns]) // eslint-disable-line react-hooks/exhaustive-deps
  return <ContextCompaction className="w-full max-w-sm" limit={100000} turns={turns} onCompact={compact} />
}
