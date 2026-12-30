import { cn } from "@/lib/utils"

const hues = [
  "text-blue-600 dark:text-blue-400",
  "text-violet-600 dark:text-violet-400",
  "text-emerald-600 dark:text-emerald-400",
  "text-orange-600 dark:text-orange-400",
  "text-pink-600 dark:text-pink-400",
  "text-teal-600 dark:text-teal-400",
]

export type AgentMarkProps = {
  /** The same name always gives the same mark and color. */
  name: string
  working?: boolean
  /** Adds a soft tile behind the mark. */
  tile?: boolean
  className?: string
}

export function agentHue(name: string) {
  let sum = 7
  for (const char of name) sum = (sum * 31 + char.charCodeAt(0)) % 9973
  return { seed: sum, className: hues[sum % hues.length] }
}

export function AgentMark({ name, working, tile, className }: AgentMarkProps) {
  const { seed, className: hue } = agentHue(name)
  const cells = Array.from({ length: 5 }, (_, y) => [0, 1, 2].map((x) => ((seed >> ((y * 3 + x) % 12)) + y * x + seed) % 5 > 1)).flatMap((row, y) =>
    row.flatMap((on, x) =>
      on
        ? x === 2
          ? [[2, y]]
          : [
              [x, y],
              [4 - x, y],
            ]
        : []
    )
  )
  return (
    <svg
      role="img"
      aria-label={working ? `${name}, working` : name}
      viewBox={tile ? "-2.5 -2.5 10 10" : "0 0 5 5"}
      fill="currentColor"
      shapeRendering="crispEdges"
      className={cn("size-4 shrink-0", hue, tile && "size-7 rounded-lg bg-current/10", className)}
    >
      {cells.map(([x, y]) => (
        <rect
          key={`${x}${y}`}
          x={x}
          y={y}
          width="1"
          height="1"
          className={cn(working && "animate-pulse motion-reduce:animate-none")}
          style={working ? { animationDelay: `${((x + y) % 5) * 140}ms`, animationDuration: "1.100s" } : undefined}
        />
      ))}
    </svg>
  )
}
