import * as React from "react"

import { WavePlayer } from "@/components/swank/wave-player"
import { images } from "../sample-images"

/** Twenty-four seconds of a small tune, made here so the demo needs no file. */
function tune() {
  const [rate, length] = [11025, 24]
  const melody = [262, 330, 392, 523, 440, 392, 330, 294, 262, 330, 440, 392, 349, 330, 294, 262, 330, 392, 440, 523, 587, 523, 440, 392, 349, 440, 523, 440, 392, 330, 294, 262, 330, 392, 523, 659, 587, 523, 440, 392, 349, 330, 294, 330, 392, 330, 294, 262]
  const bass = [131, 110, 87, 98, 131, 165, 87, 98, 110, 87, 98, 131]
  const size = rate * length
  const sound = new Uint8Array(44 + size)
  const head = new DataView(sound.buffer)
  const word = (at: number, text: string) => [...text].forEach((c, i) => head.setUint8(at + i, c.charCodeAt(0)))
  word(0, "RIFF")
  head.setUint32(4, 36 + size, true)
  word(8, "WAVEfmt ")
  ;[[16, 16], [24, rate], [28, rate], [40, size]].forEach(([at, value]) => head.setUint32(at, value, true))
  ;[[20, 1], [22, 1], [32, 1], [34, 8]].forEach(([at, value]) => head.setUint16(at, value, true))
  word(36, "data")
  for (let i = 0; i < size; i++) {
    const beat = (i / rate) * 2
    const turn = (i / rate) * Math.PI * 2
    const note = Math.exp(-(beat % 1) * 2.4) * (0.55 + 0.45 * Math.sin(beat * 0.42 + 0.4) * Math.cos(Math.floor(beat) * 1.9))
    const low = Math.exp(-((beat % 4) / 4) * 1.8)
    const pitch = melody[Math.floor(beat)]
    const wave = note * (Math.sin(turn * pitch) + 0.3 * Math.sin(turn * pitch * 2)) * 46 + low * Math.sin(turn * bass[Math.floor(beat / 4)]) * 26
    sound[44 + i] = 128 + wave * Math.min(1, (length - i / rate) * 0.8, (i / rate) * 40)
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
  return src ? <WavePlayer src={src} title="Walking home" by="The Demo Band" cover={images[6].src} skip={5} /> : null
}
