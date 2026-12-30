import * as React from "react"

import { cn } from "@/lib/utils"

// Two short bursts and a long rest. A signal that never settles is hard to read.
const keyframes = `
@keyframes swank-static-a { 0% { opacity: 1; clip-path: inset(0 0 86% 0); transform: translate(-0.05em, 0) } 3% { opacity: 1; clip-path: inset(38% 0 48% 0); transform: translate(0.08em, 0) } 6% { opacity: 1; clip-path: inset(72% 0 6% 0); transform: translate(-0.1em, 0) } 9% { opacity: 1; clip-path: inset(14% 0 70% 0); transform: translate(0.05em, 0) } 12% { opacity: 1; clip-path: inset(56% 0 30% 0); transform: translate(-0.04em, 0) } 15% { opacity: 0 } 54% { opacity: 1; clip-path: inset(0 0 86% 0); transform: translate(-0.05em, 0) } 56.6% { opacity: 1; clip-path: inset(38% 0 48% 0); transform: translate(0.08em, 0) } 59.2% { opacity: 1; clip-path: inset(72% 0 6% 0); transform: translate(-0.1em, 0) } 61.8% { opacity: 0 } 100% { opacity: 0 } }
@keyframes swank-static-b { 0% { opacity: 1; clip-path: inset(62% 0 20% 0); transform: translate(0.07em, 0) } 3% { opacity: 1; clip-path: inset(6% 0 80% 0); transform: translate(-0.08em, 0) } 6% { opacity: 1; clip-path: inset(44% 0 40% 0); transform: translate(0.11em, 0) } 9% { opacity: 1; clip-path: inset(84% 0 2% 0); transform: translate(-0.05em, 0) } 12% { opacity: 1; clip-path: inset(26% 0 62% 0); transform: translate(0.06em, 0) } 15% { opacity: 0 } 54% { opacity: 1; clip-path: inset(62% 0 20% 0); transform: translate(0.07em, 0) } 56.6% { opacity: 1; clip-path: inset(6% 0 80% 0); transform: translate(-0.08em, 0) } 59.2% { opacity: 1; clip-path: inset(44% 0 40% 0); transform: translate(0.11em, 0) } 61.8% { opacity: 0 } 100% { opacity: 0 } }`

/** A bad antenna signal for your heading: slices jump sideways and the colors come apart. */
export function StaticText({ text, always = false, className, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; always?: boolean }) {
  const layer = "pointer-events-none absolute inset-0 bg-(--swank-paper,var(--background)) opacity-0 motion-reduce:hidden"
  return (
    <span className={cn("group/static relative inline-block ", className)} {...props}>
      <style href="swank-static" precedence="default">{keyframes}</style>
      {text}
      <span aria-hidden className={cn(layer, "text-cyan-500 dark:text-cyan-400", always ? "animate-[swank-static-a_3.6s_steps(1)_infinite]" : "group-hover/static:animate-[swank-static-a_2.4s_steps(1)_infinite]")}>{text}</span>
      <span aria-hidden className={cn(layer, "text-rose-500", always ? "animate-[swank-static-b_3.6s_steps(1)_infinite]" : "group-hover/static:animate-[swank-static-b_2.4s_steps(1)_infinite]")}>{text}</span>
    </span>
  )
}
