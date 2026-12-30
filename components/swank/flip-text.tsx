import * as React from "react"

import { cn } from "@/lib/utils"

/** Letters that roll over to a second face when you hover the text or a parent with the group class. */
export function FlipText({ text, to = text, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; to?: string }) {
  const [front, back] = [[...text], [...to]]
  return (
    <span className={cn("group/flip inline-block whitespace-nowrap", className)} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-block [perspective:12em]">
        {Array.from({ length: Math.max(front.length, back.length) }, (_, i) => (
          <span
            key={i}
            className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.3,1.2,0.4,1)] [transform-origin:50%_50%_-0.6em] [transform-style:preserve-3d] group-hover/flip:[transform:rotateX(90deg)] group-hover:[transform:rotateX(90deg)] motion-reduce:transition-none"
            style={{ transitionDelay: `${i * 22}ms` }}
          >
            <span className="inline-block whitespace-pre [backface-visibility:hidden]">{front[i] ?? " "}</span>
            <span className="absolute inset-0 text-center whitespace-pre text-[var(--swank-flip,currentColor)] [backface-visibility:hidden] [transform-origin:50%_50%_-0.6em] [transform:rotateX(-90deg)]">{back[i] ?? " "}</span>
          </span>
        ))}
      </span>
    </span>
  )
}
