import * as React from "react"

import { Letters } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-domino { 0%, 4% { transform: rotate(0) } 14% { transform: rotate(74deg) } 17% { transform: rotate(68deg) } 20%, 62% { transform: rotate(72deg) } 74% { transform: rotate(-6deg) } 80%, 100% { transform: rotate(0) } }"

/** Letters that knock each other over, then stand back up. */
export function DominoText({ text, hold = 3600, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; hold?: number }) {
  return (
    <span className={cn("inline-block pr-[0.6em]", className)} {...props}>
      <style href="swank-domino" precedence="default">{keyframes}</style>
      <Letters text={text}>
        {(letter, index) => (
          <span key={index} className="inline-block origin-[85%_82%] motion-safe:animate-[swank-domino_ease-in-out_infinite]" style={{ animationDuration: `${hold}ms`, animationDelay: `${index * 65}ms` }}>
            {letter}
          </span>
        )}
      </Letters>
    </span>
  )
}
