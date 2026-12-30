import * as React from "react"

import { cn } from "@/lib/utils"

export type LiveCursorProps = {
  name: string
  /** Position in pixels from the parent's top left corner. */
  x: number
  y: number
  /** Any CSS color. */
  color: string
  /** What they are typing or doing. Replaces the name. */
  message?: string
  /** Keeps its size inside a zoomed parent. */
  scale?: number
  className?: string
}

export function LiveCursor({ name, x, y, color, message, scale = 1, className }: LiveCursorProps) {
  const id = React.useId()
  const lit = `linear-gradient(to bottom, color-mix(in oklab, ${color} 88%, white), ${color})`
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-20 origin-top-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        className
      )}
      style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}
    >
      <svg width="22" height="24" viewBox="0 0 22 24" className="-mt-0.5 -ml-0.5 overflow-visible drop-shadow-[0_2px_3px_rgb(0_0_0/0.28)]">
        <linearGradient id={id} x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" style={{ stopColor: `color-mix(in oklab, ${color} 78%, white)` }} />
          <stop offset="0.7" style={{ stopColor: color }} />
        </linearGradient>
        <path
          d="M2.3 3.6C1.95 2.65 2.85 1.75 3.8 2.12L17.9 7.65C18.95 8.06 18.9 9.56 17.83 9.9L11.6 11.85C11.25 11.96 10.97 12.23 10.85 12.58L8.75 18.75C8.39 19.81 6.9 19.83 6.5 18.79Z"
          fill={`url(#${id})`}
          stroke="white"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {/* A new message pops in at the corner that touches the pointer. */}
      <span
        key={message ?? name}
        className="absolute top-4.5 left-3.5 origin-top-left rounded-full rounded-tl-[min(5px,var(--radius,5px))] px-2.5 py-1 text-[11px] leading-4 font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_1px_2px_rgb(0_0_0/0.2),0_6px_14px_-4px_rgb(0_0_0/0.3)] transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none starting:scale-75 starting:opacity-0"
        style={{ background: color, backgroundImage: message ? undefined : lit }}
      >
        {message ?? name}
      </span>
    </div>
  )
}
