import * as React from "react"

import { cn } from "@/lib/utils"

const face = "inline-block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.3,1.2,0.4,1)] [transform-origin:50%_50%_-0.6em] [backface-visibility:hidden] motion-reduce:transition-none"
const frontFace = "group-hover/flip:[transform:rotateX(90deg)] group-hover:[transform:rotateX(90deg)] group-focus-visible:[transform:rotateX(90deg)]"
const backFace = "text-[var(--swank-flip,currentColor)] [transform:rotateX(-90deg)] group-hover/flip:[transform:rotateX(0deg)] group-hover:[transform:rotateX(0deg)] group-focus-visible:[transform:rotateX(0deg)]"

/** Letters that roll over to a second face when you hover the text or a parent with the group class. */
export function FlipText({ text, to = text, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; to?: string }) {
  // Words that pair up can wrap on their own. Otherwise the whole line stays together.
  const [from, into] = [text.split(" "), to.split(" ")]
  const groups = from.length === into.length ? from.map((word, i) => [word, into[i]]) : [[text, to]]
  let index = 0
  return (
    <span className={cn("group/flip inline-block", className)} {...props}>
      <span className="sr-only">{to === text ? text : `${text}, ${to}`}</span>
      <span aria-hidden>
        {groups.map(([word, other], g) => {
          const [front, back] = [[...word], [...other]]
          const start = index
          index += Math.max(front.length, back.length)
          return (
            <React.Fragment key={g}>
              {g > 0 && " "}
              {/* Both sides are set on their own, so each keeps its natural spacing. */}
              <span className="inline-grid justify-items-start whitespace-pre [perspective:12em]">
                {[front, back].map((letters, side) => (
                  <span key={side} className="[grid-area:1/1] [transform-style:preserve-3d]">
                    {letters.map((letter, i) => (
                      <span
                        key={i}
                        className={cn(face, side ? backFace : frontFace)}
                        style={{ transitionDelay: `${(start + i) * 18}ms` }}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </React.Fragment>
          )
        })}
      </span>
    </span>
  )
}
