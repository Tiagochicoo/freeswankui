import { Resizable } from "@/components/swank/resizable"

export default function Demo() {
  return (
    <Resizable collapsible className="h-52 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="space-y-2 p-4">
        <p className="font-semibold">Files</p>
        <p className="text-muted-foreground">Drag the line, or focus it and use the arrow keys.</p>
      </div>
      <Resizable orientation="vertical" defaultSize={60}>
        <div className="p-4">
          <p className="font-semibold">Editor</p>
        </div>
        <div className="p-4">
          <p className="font-semibold">Output</p>
        </div>
      </Resizable>
    </Resizable>
  )
}
