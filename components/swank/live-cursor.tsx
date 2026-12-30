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
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-20 origin-top-left transition-transform duration-700 ease-out motion-reduce:transition-none",
        className
      )}
      style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}
    >
      <svg width="18" height="20" viewBox="0 0 18 20" className="drop-shadow-sm">
        <path d="M2 2 L15.500 8.500 L9.200 10.800 L6.200 17 Z" fill={color} stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span
        className="absolute top-4 left-3 rounded-full rounded-tl-sm px-2 py-0.5 text-[11px] leading-4 font-medium whitespace-nowrap text-white shadow-sm"
        style={{ background: color }}
      >
        {message ?? name}
      </span>
    </div>
  )
}
