import { BrowserFrame } from "@/components/swank/browser-frame"
import { SoftSpectrum } from "@/components/swank/soft-spectrum"

export default function Demo() {
  return (
    <BrowserFrame url="example.com" tabs={["Slow mornings", "Recipes"]} className="w-full max-w-xl">
      <div className="relative flex h-56 flex-col items-center justify-center gap-3 overflow-hidden text-center">
        <SoftSpectrum />
        <h2 className="relative text-3xl font-semibold tracking-tight">Slow mornings</h2>
        <p className="relative text-sm">A weekly letter about breakfast.</p>
      </div>
    </BrowserFrame>
  )
}
