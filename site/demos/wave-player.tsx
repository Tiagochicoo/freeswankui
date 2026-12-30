import * as React from "react"

import { WavePlayer } from "@/components/swank/wave-player"

/** Eight seconds of a small tune, made here so the demo needs no file. */
function tune() {
  const rate = 11025
  const notes = [262, 330, 392, 523, 440, 392, 330, 294, 262, 330, 440, 392, 349, 330, 294, 262]
  const sound = new Uint8Array(44 + rate * 8)
  const head = new DataView(sound.buffer)
  const word = (at: number, text: string) => [...text].forEach((c, i) => head.setUint8(at + i, c.charCodeAt(0)))
  word(0, "RIFF")
  head.setUint32(4, 36 + rate * 8, true)
  word(8, "WAVEfmt ")
  ;[[16, 16], [24, rate], [28, rate], [40, rate * 8]].forEach(([at, value]) => head.setUint32(at, value, true))
  ;[[20, 1], [22, 1], [32, 1], [34, 8]].forEach(([at, value]) => head.setUint16(at, value, true))
  word(36, "data")
  for (let i = 0; i < rate * 8; i++) {
    const beat = (i / rate) * 2
    const fade = Math.exp(-(beat % 1) * 3) * (0.55 + 0.45 * Math.sin(beat * 0.8))
    sound[44 + i] = 128 + 70 * fade * Math.sin((i / rate) * notes[Math.floor(beat)] * Math.PI * 2)
  }
  return URL.createObjectURL(new Blob([sound], { type: "audio/wav" }))
}

export default function Demo() {
  const [src, setSrc] = React.useState<string>()
  React.useEffect(() => {
    const url = tune()
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [])
  return src ? <WavePlayer src={src} title="Walking home" by="The Demo Band" /> : null
}
