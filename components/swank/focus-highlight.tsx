import * as React from "react"

import { useSeen } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/** Starts a paragraph blurred, sharpens it, then runs a marker pen over the phrases you choose. */
export function FocusHighlight({ text, mark, color = "var(--brand-600)", className, style, ...props }: Omit<React.ComponentProps<"p">, "children"> & { text: string; mark: string[]; color?: string }) {
  const [ref, seen] = useSeen<HTMLParagraphElement>()
  const parts = mark.length ? text.split(new RegExp(`(${mark.map(escape).join("|")})`)) : [text]
  return (
    <p
      ref={ref}
      className={cn("transition-[filter,opacity] duration-1000 motion-reduce:transition-none", !seen && "opacity-0 blur-md motion-reduce:opacity-100 motion-reduce:blur-none", className)}
      style={{ "--swank-mark": color, ...style } as React.CSSProperties}
      {...props}
    >
      {parts.map((part, i) =>
        i % 2 === 0 ? part : (
          // The ink runs a little past the words, but never over a comma or a full stop.
          <mark
            key={i}
            className={cn(
              "-ml-[0.05em] box-decoration-clone rounded-[0.2em] bg-transparent bg-[linear-gradient(var(--swank-mark),var(--swank-mark))] bg-no-repeat px-[0.12em] py-[0.05em] transition-[background-size,color] duration-700 ease-out motion-reduce:transition-none",
              /^[.,;:!?)]/.test(parts[i + 1] ?? "") ? "-mr-[0.02em]" : "-mr-[0.05em]",
              seen ? "bg-[length:100%_100%] text-white" : "bg-[length:0%_100%] text-inherit"
            )}
            style={{ transitionDelay: `${700 + ((i - 1) / 2) * 260}ms, ${900 + ((i - 1) / 2) * 260}ms` }}
          >
            {part}
          </mark>
        )
      )}
    </p>
  )
}
