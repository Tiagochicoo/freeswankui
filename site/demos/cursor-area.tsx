import { CursorArea } from "@/components/swank/cursor-area"
import { cn } from "@/lib/utils"

export default function Demo() {
  return (
    <CursorArea
      idle
      className="flex h-72 w-full max-w-2xl items-center justify-center rounded-2xl bg-muted/50 ring-1 ring-border"
      cursor={({ over }) => <span className={cn("block -translate-1/2 rounded-full bg-indigo-500 transition-[width,height] duration-200", over ? "size-12 opacity-50" : "size-5")} />}
    >
      <a href="#/components" className="text-3xl font-semibold tracking-[-0.03em]">Point at this link</a>
    </CursorArea>
  )
}
