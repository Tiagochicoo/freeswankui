import { ScrollArea } from "@/components/swank/scroll-area"

const notes = [
  "Faster search across long documents",
  "Fixes for pasted tables",
  "Dark covers for exported files",
  "Comments stay open while you type",
  "Smaller download on phones",
  "Undo works after a reload",
]

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="flex h-11 items-center justify-between border-b border-border/70 px-4">
        <span className="font-semibold">Releases</span>
        <span className="text-xs text-muted-foreground tabular-nums">16 this year</span>
      </div>
      <ScrollArea label="Releases" className="h-64 rounded-t-none rounded-b-2xl px-4 py-1.5">
        {Array.from({ length: 16 }, (_, i) => (
          <div key={i} className="flex items-baseline gap-3 py-2">
            <span className="w-8 shrink-0 font-medium tabular-nums">4.{16 - i}</span>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{notes[i % notes.length]}</span>
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{i + 1} w ago</span>
          </div>
        ))}
      </ScrollArea>
    </div>
  )
}
