import { GlowBorder } from "@/components/swank/glow-border"

export default function Demo() {
  return (
    <GlowBorder className="w-full max-w-sm">
      <div className="p-6">
        <h3 className="text-lg font-semibold tracking-tight">Your export is on its way</h3>
        <p className="mt-1 text-sm text-muted-foreground">We are packing 1,204 files. You can close this window and we will send you a note.</p>
      </div>
    </GlowBorder>
  )
}
