"use client"

import { Flag } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type TreeQuestion = { id: string; ask: string; /** Two or more ways on. */ answers: { label: string; next: TreeQuestion | TreeResult }[] }
export type TreeResult = { id: string; result: string; tone?: Tone }
type Placed = { id: string; x: number; y: number; node: TreeQuestion | TreeResult; from?: string; label?: string; index?: number }

export function QuestionPaths({
  tree,
  route,
  onRouteChange,
  className,
}: {
  tree: TreeQuestion
  /** Chosen answer per question id. */ route: Record<string, number>
  onRouteChange: (route: Record<string, number>) => void
  className?: string
}) {
  const placed: Placed[] = []
  let leaf = 0
  const lay = (node: TreeQuestion | TreeResult, depth: number, from?: string, label?: string, index?: number): number => {
    const y =
      "ask" in node
        ? node.answers.map((answer, i) => lay(answer.next, depth + 1, node.id, answer.label, i)).reduce((a, b, _, all) => a + b / all.length, 0)
        : leaf++ * 64
    placed.push({ id: node.id, x: depth * 250 + 4, y: y + 4, node, from, label, index })
    return y
  }
  lay(tree, 0)
  const on = new Set<string>()
  let at: TreeQuestion | TreeResult = tree
  for (;;) {
    on.add(at.id)
    if (!("ask" in at)) break
    at = at.answers[route[at.id] ?? 0].next
  }
  // On a phone the questions go down the page, each answer one step further in.
  const down: Record<string, { x: number; y: number; width: number; height: number }> = {}
  let rowAt = 0
  const stack = (node: TreeQuestion | TreeResult, depth: number) => {
    down[node.id] = { x: 4 + depth * 56, y: 4 + rowAt++ * 58, width: 312 - depth * 56, height: 48 }
    if ("ask" in node) node.answers.forEach((answer) => stack(answer.next, depth + 1))
  }
  stack(tree, 0)
  return (
    <FlowCanvas
      label="Decision tree"
      className={cn("w-full text-[13px]", className)}
      width={Math.max(...placed.map((item) => item.x)) + 184}
      height={leaf * 64 - 4}
      compact={{ width: 320, height: rowAt * 58 - 2, at: down, axis: "rail" }}
      nodes={placed.map((item) => ({ ...item, width: 180, height: 48 }))}
      edges={placed
        .filter((item) => item.from)
        .map((item) => ({
          from: item.from!,
          to: item.id,
          label: item.label,
          tone: on.has(item.id) ? ("blue" as const) : ("gray" as const),
          dashed: !on.has(item.id),
        }))}
      renderNode={({ node }) =>
        "ask" in node ? (
          <button
            type="button"
            aria-label={`${node.ask} Change the answer, now ${node.answers[route[node.id] ?? 0].label}`}
            onClick={() => onRouteChange({ ...route, [node.id]: ((route[node.id] ?? 0) + 1) % node.answers.length })}
            className={cn(
              "flex h-12 w-full items-center rounded-xl bg-card px-3 text-left leading-4.5 font-medium shadow-xs ring-1 ring-border/70 transition-[opacity,box-shadow] outline-none hover:ring-foreground/30 focus-visible:ring-2 focus-visible:ring-ring",
              on.has(node.id) ? "ring-2 ring-brand-500" : "opacity-65"
            )}
          >
            {node.ask}
          </button>
        ) : (
          <span
            className={cn(
              "flex h-12 items-center gap-2 rounded-full px-4 font-medium transition-opacity",
              tones[node.tone ?? "gray"].soft,
              !on.has(node.id) && "opacity-60"
            )}
          >
            <Flag aria-hidden className="size-3.5" />
            {node.result}
          </span>
        )
      }
    />
  )
}
