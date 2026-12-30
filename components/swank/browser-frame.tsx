import * as React from "react"
import { ChevronLeft, ChevronRight, Lock, Plus, RotateCw } from "lucide-react"

import { cn } from "@/lib/utils"

/** A browser window around a screenshot or a live piece of your app. The window itself is decoration. */
export function BrowserFrame({ url, tabs = [], className, children, ...props }: React.ComponentProps<"div"> & { url: string; tabs?: string[] }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-card shadow-2xl shadow-black/10 ring-1 ring-border", className)} {...props}>
      <div aria-hidden className="bg-muted/70 select-none">
        <div className="flex items-end gap-1 px-3 pt-2">
          <div className="mr-3 flex gap-1.5 self-center pb-1.5">{["bg-red-400", "bg-amber-400", "bg-emerald-400"].map((color) => <span key={color} className={cn("size-2.5 rounded-full", color)} />)}</div>
          {tabs.map((tab, i) => <span key={tab} className={cn("max-w-40 truncate rounded-t-lg px-3 py-1.5 text-xs", i === 0 ? "bg-card font-medium" : "text-muted-foreground")}>{tab}</span>)}
          <Plus className="mb-1.5 ml-1 size-3.5 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-2.5 border-b border-border/70 bg-card px-3 py-1.5 text-muted-foreground">
          <ChevronLeft className="size-4" />
          <ChevronRight className="size-4 opacity-40" />
          <RotateCw className="size-3.5" />
          <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs"><Lock className="size-3 shrink-0" /><span className="truncate">{url}</span></span>
        </div>
      </div>
      {children}
    </div>
  )
}
