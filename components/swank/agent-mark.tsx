import { cn } from "@/lib/utils"

const hues = [
  "text-blue-600 dark:text-blue-400",
  "text-orange-600 dark:text-orange-400",
  "text-emerald-600 dark:text-emerald-400",
  "text-violet-600 dark:text-violet-400",
  "text-pink-600 dark:text-pink-400",
  "text-cyan-600 dark:text-cyan-400",
  "text-amber-600 dark:text-amber-400",
  "text-indigo-600 dark:text-indigo-400",
  "text-lime-600 dark:text-lime-400",
  "text-rose-600 dark:text-rose-400",
]

// Each part is the left half of the face, from the outer edge to the middle. The right half mirrors it.
const tops = [".#...##.", "..#...#.", ".#....#.", "......##", "...#...#", "#..###.#", "....####", "#...##.."]
const heads = ["################", ".###########.###", ".###############", ".###.###.###.###", "########.###.###", ".###.###########"]
const feet = [".#.#.#.#", ".##..#..", ".###....", "#####..#", "#.#.#.#.", "..##.#..", ".#..##.."]
// The cells of the left eye, as [column, row].
const eyes = [
  [[2, 3], [2, 4]],
  [[2, 3]],
  [[2, 4]],
  [[1, 3], [2, 3]],
  [[1, 3], [1, 4]],
  [[1, 4], [2, 3]],
]

const keyframes = `@keyframes swank-mark-step { 50% { transform: translateY(1px) } }
@keyframes swank-mark-blink { 0%, 88% { opacity: 0 } 89%, 97% { opacity: 1 } 98% { opacity: 0 } }`

export type AgentMarkProps = {
  /** The same name always gives the same face and color. */
  name: string
  /** It walks on the spot and blinks. */
  working?: boolean
  /** Adds a soft tile behind the face. */
  tile?: boolean
  className?: string
}

export function agentHue(name: string) {
  let seed = 2166142117
  for (const char of name) seed = Math.imul(seed ^ char.codePointAt(0)!, 16777619) >>> 0
  seed = Math.imul(seed ^ (seed >>> 15), 2246822519) >>> 0
  seed = (seed ^ (seed >>> 13)) >>> 0
  return { seed, className: hues[seed % hues.length] }
}

/** Draws cells and their mirror image as one shape, so no seams show between them. */
const draw = (cells: number[][]) => cells.map(([x, y]) => `M${x} ${y}h1v1h-1zM${7 - x} ${y}h1v1h-1z`).join("")
const read = (part: string, top: number) => [...part].flatMap((cell, i) => (cell === "#" ? [[i % 4, top + Math.floor(i / 4)]] : []))

export function AgentMark({ name, working, tile, className }: AgentMarkProps) {
  const { seed, className: hue } = agentHue(name)
  const pick = <T,>(list: T[], shift: number) => list[(seed >>> shift) % list.length]
  const head = pick(heads, 5)
  // A narrow head has no room for eyes near its edge.
  const eye = head === heads[3] ? eyes[(seed >>> 9) % 3] : pick(eyes, 9)
  const face = [...read(pick(tops, 14), 0), ...read(head, 2)].filter(([x, y]) => !eye.some(([a, b]) => a === x && b === y))
  const delay = `-${(seed % 20) / 10}s`
  return (
    <svg
      role="img"
      aria-label={working ? `${name}, working` : name}
      viewBox={tile ? "-3 -3 14 14" : "0 0 8 8"}
      fill="currentColor"
      className={cn("size-4 shrink-0", hue, tile && "size-7 rounded-lg bg-current/12 inset-ring inset-ring-current/12", className)}
    >
      <path d={draw(read(pick(feet, 18), 6))} />
      <g className={cn(working && "motion-safe:animate-[swank-mark-step_.7s_steps(1)_infinite]")} style={{ animationDelay: delay }}>
        {working && (
          <style href="swank-mark" precedence="default">
            {keyframes}
          </style>
        )}
        <path d={draw(face)} />
        {working && <path d={draw(eye)} className="opacity-0 motion-safe:animate-[swank-mark-blink_3s_linear_infinite]" style={{ animationDelay: delay }} />}
      </g>
    </svg>
  )
}
