import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = `
@keyframes swank-crowd { 0%, 100% { translate: 0 0 } 20% { translate: 0.35em -0.18em } 45% { translate: -0.25em 0.2em } 70% { translate: 0.2em 0.28em } }
@keyframes swank-crowd-select { 0%, 12%, 88%, 100% { background-size: 0% 100% } 30%, 70% { background-size: 100% 100% } }`
const crew = [{ name: "Carla", color: "#6366f1" }, { name: "Tom", color: "#f43f5e" }, { name: "Aiko", color: "#10b981" }, { name: "Sam", color: "#f59e0b" }]

/** A heading with a few busy teammates: their labeled pointers roam over it. */
export function CrowdText({ text, people = crew, className, style, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; people?: { name: string; color: string }[] }) {
  return (
    <span className={cn("relative inline-block px-[0.15em]", className)} style={style} {...props}>
      <style href="swank-crowd" precedence="default">{keyframes}</style>
      <span
        className="rounded-[0.08em] bg-no-repeat motion-safe:animate-[swank-crowd-select_7s_ease-in-out_infinite]"
        style={{ backgroundImage: `linear-gradient(${people[0]?.color}40, ${people[0]?.color}40)`, backgroundSize: "0% 100%" }}
      >
        {text}
      </span>
      {people.map(({ name, color }, i) => {
        const angle = (i / people.length) * Math.PI * 2 + 0.5
        // On the right the name hangs to the left, so it stays on narrow screens.
        const inward = Math.cos(angle) > 0.3
        return (
          <span
            key={name}
            aria-hidden
            className="pointer-events-none absolute motion-safe:animate-[swank-crowd_ease-in-out_infinite]"
            style={{ left: `${50 + Math.cos(angle) * 52}%`, top: `${46 + Math.sin(angle) * 78}%`, animationDuration: `${5 + i * 1.3}s`, animationDelay: `${-i * 1.7}s` }}
          >
            <svg viewBox="0 0 20 20" className="size-5" style={{ color }}><path d="M3.400 2.300c-.7-.3-1.400.4-1.100 1.100l5 13.300c.3.8 1.400.8 1.700 0l1.900-5a1 1 0 0 1 .6-.6l5-1.900c.8-.3.8-1.400 0-1.700Z" fill="currentColor" stroke="white" strokeWidth="1.500" strokeLinejoin="round" /></svg>
            <span className={cn("block w-max rounded-full px-2 py-0.5 text-[11px] leading-4 font-medium tracking-normal text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_2px_8px_-1px_rgb(0_0_0/0.3)]", inward ? "ml-1 -translate-x-full rounded-tr-[min(5px,var(--radius,5px))]" : "ml-3 rounded-tl-[min(5px,var(--radius,5px))]")} style={{ background: `color-mix(in oklab, ${color}, black 18%)` }}>{name}</span>
          </span>
        )
      })}
    </span>
  )
}
