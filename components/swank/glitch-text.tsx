import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = `
@keyframes swank-glitch-a { 0%, 100% { clip-path: inset(0 0 86% 0); transform: translate(-0.06em, 0) } 20% { clip-path: inset(38% 0 48% 0); transform: translate(0.08em, 0) } 40% { clip-path: inset(72% 0 6% 0); transform: translate(-0.1em, 0) } 60% { clip-path: inset(14% 0 70% 0); transform: translate(0.05em, 0) } 80% { clip-path: inset(56% 0 30% 0); transform: translate(-0.04em, 0) } }
@keyframes swank-glitch-b { 0%, 100% { clip-path: inset(62% 0 20% 0); transform: translate(0.07em, 0) } 25% { clip-path: inset(6% 0 80% 0); transform: translate(-0.09em, 0) } 50% { clip-path: inset(44% 0 40% 0); transform: translate(0.12em, 0) } 75% { clip-path: inset(84% 0 2% 0); transform: translate(-0.05em, 0) } }`

/** Text that tears and splits its colors. */
export function GlitchText({ text, always = false, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; always?: boolean }) {
  const layer = cn(
    "pointer-events-none absolute inset-0 motion-reduce:hidden",
    always ? "opacity-100" : "opacity-0 [animation-play-state:paused] group-hover/glitch:opacity-100 group-hover/glitch:[animation-play-state:running]"
  )
  return (
    <span className={cn("group/glitch relative inline-block whitespace-nowrap", className)} {...props}>
      <style href="swank-glitch" precedence="default">{keyframes}</style>
      {text}
      <span aria-hidden className={cn(layer, "animate-[swank-glitch-a_0.7s_steps(1)_infinite] bg-background text-cyan-500 dark:text-cyan-400")}>{text}</span>
      <span aria-hidden className={cn(layer, "animate-[swank-glitch-b_0.9s_steps(1)_infinite] bg-background text-rose-500")}>{text}</span>
    </span>
  )
}
