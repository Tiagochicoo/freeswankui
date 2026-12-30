import * as React from "react"

import { Letters } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-domino { 0%, 4% { transform: rotate(0); animation-timing-function: ease-in } 13% { transform: rotate(27deg); animation-timing-function: ease-out } 16% { transform: rotate(19deg) } 19%, 44% { transform: rotate(22deg); animation-timing-function: ease-in-out } 55% { transform: rotate(-7deg) } 61% { transform: rotate(2deg) } 66%, 100% { transform: rotate(0) } }"

/** Letters that tip into each other like dominoes, rest on the next one, then stand back up. You can read them all the way through. */
export function DominoText({ text, hold = 3600, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; hold?: number }) {
  return (
    <span className={cn("inline-block", className)} {...props}>
      <style href="swank-domino" precedence="default">{keyframes}</style>
      <Letters text={text}>
        {(letter, index) => (
          <span key={index} className="inline-block origin-[80%_82%] motion-safe:animate-[swank-domino_infinite]" style={{ animationDuration: `${hold}ms`, animationDelay: `${index * 65}ms` }}>
            {letter}
          </span>
        )}
      </Letters>
    </span>
  )
}
