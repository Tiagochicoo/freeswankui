import { CursorArea } from "@/components/swank/cursor-area"
import { cn } from "@/lib/utils"

/** An area where the cursor is a dot with a ring. The ring opens around links and can carry a label. */
export function RingCursor({ color = "currentColor", ...props }: Omit<React.ComponentProps<typeof CursorArea>, "cursor">) {
  return (
    <CursorArea
      cursor={({ over, down }) => {
        const label = over && over !== "link" ? over : null
        return (
          <div className={cn("relative transition-transform duration-200", down && "scale-75")} style={{ color }}>
            <span className={cn("absolute block size-1.5 -translate-1/2 rounded-full bg-current transition-opacity", label && "opacity-0")} />
            <span
              className={cn(
                "absolute flex -translate-1/2 items-center justify-center rounded-full border-[1.5px] border-current transition-[width,height,background-color] duration-300 ease-[cubic-bezier(0.3,1.4,0.5,1)]",
                label ? "size-20 bg-current" : over ? "size-14 bg-current/10" : "size-8"
              )}
            >
              {label && <span className="text-xs font-medium text-background">{label}</span>}
            </span>
          </div>
        )
      }}
      {...props}
    />
  )
}
