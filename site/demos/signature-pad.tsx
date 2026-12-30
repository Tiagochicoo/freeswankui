import * as React from "react"

import { SignaturePad } from "@/components/swank/signature-pad"

/** A sample name, written as a few curves and sampled along their length. */
const curves = ["M52 122C70 100 96 40 112 34C122 30 116 74 118 98C119 114 124 120 134 108", "M72 92C94 84 122 82 142 86", "M134 108C140 92 150 86 152 94C154 104 146 118 154 114C164 108 166 88 176 90C184 92 172 116 182 114C192 112 196 90 208 90C218 91 214 116 202 114C192 112 206 86 216 88C218 100 214 116 224 112", "M228 114C234 90 240 62 244 38", "M232 48C254 28 278 40 266 58C260 70 248 73 241 75C264 70 280 84 268 101C258 115 240 117 228 111", "M282 101C298 96 302 82 292 82C280 84 278 112 294 112C306 112 312 92 324 87C312 84 306 112 322 112C336 110 346 70 352 42C348 70 342 96 342 114C348 98 362 88 364 94C362 102 350 102 354 106C362 116 380 114 400 100"]

export default function Demo() {
  const [strokes, setStrokes] = React.useState<[number, number][][]>()
  const [signed, setSigned] = React.useState(true)
  React.useEffect(() => {
    const scale = Math.min(0.92, (innerWidth - 120) / 400)
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
    setStrokes(
      curves.map((curve) => {
        path.setAttribute("d", curve)
        const length = path.getTotalLength()
        return Array.from({ length: Math.ceil(length / 5) }, (_, i): [number, number] => {
          const { x, y } = path.getPointAtLength(i * 5)
          return [x * scale + 10, y * scale + 28]
        })
      })
    )
  }, [])
  return (
    <div className="w-full max-w-md">
      <div className="mb-3 flex items-end justify-between gap-4">
        <div>
          <h3 className="text-lg leading-tight font-semibold tracking-tight">Rental agreement</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Studio 4, from 1 March</p>
        </div>
        <p className="text-sm font-medium tabular-nums">$1,450 a month</p>
      </div>
      {strokes ? <SignaturePad label="Ana Beck" defaultStrokes={strokes} onChange={(image) => setSigned(image !== null)} /> : <div className="h-48" />}
      <button type="button" disabled={!signed} className="mt-3 h-10 w-full rounded-xl bg-primary text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_1px_2px_rgb(0_0_0/0.2)] transition-opacity outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-40">
        Sign and send
      </button>
    </div>
  )
}
