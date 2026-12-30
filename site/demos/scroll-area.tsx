import { ScrollArea } from "@/components/swank/scroll-area"

export default function Demo() {
  return (
    <div className="w-full max-w-64 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <ScrollArea label="Releases" className="h-52 p-2">
        {Array.from({ length: 16 }, (_, i) => (
          <div key={i} className="flex justify-between rounded-lg px-2.5 py-2">
            <span className="font-medium">Release 4.{16 - i}</span>
            <span className="text-muted-foreground">{i + 1} w ago</span>
          </div>
        ))}
      </ScrollArea>
    </div>
  )
}
