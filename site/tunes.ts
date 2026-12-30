/** Short tunes made in code, so the audio demos need no files. Notes are in half steps from A3, one per half second. */
export function makeTune(notes: number[], bass: number[], soft = 2.4) {
  const rate = 11025
  const seconds = notes.length / 2
  const size = Math.floor(rate * seconds)
  const bytes = new Uint8Array(44 + size)
  const head = new DataView(bytes.buffer)
  const word = (at: number, text: string) => [...text].forEach((letter, i) => head.setUint8(at + i, letter.charCodeAt(0)))
  word(0, "RIFF")
  word(8, "WAVEfmt ")
  word(36, "data")
  for (const [at, value] of [[4, 36 + size], [16, 16], [24, rate], [28, rate], [40, size]]) head.setUint32(at, value, true)
  for (const [at, value] of [[20, 1], [22, 1], [32, 1], [34, 8]]) head.setUint16(at, value, true)
  const pitch = (step: number) => 220 * 2 ** (step / 12)
  for (let i = 0; i < size; i++) {
    const time = i / rate
    const beat = time * 2
    const turn = time * Math.PI * 2
    const high = Math.exp(-(beat % 1) * soft) * (Math.sin(turn * pitch(notes[Math.floor(beat)])) + 0.25 * Math.sin(turn * 2 * pitch(notes[Math.floor(beat)])))
    const low = Math.exp(-((beat % 4) / 4) * 1.6) * Math.sin(turn * pitch(bass[Math.floor(beat / 4) % bass.length] - 12))
    bytes[44 + i] = 128 + (high * 40 + low * 28) * Math.min(1, time * 40, seconds - time)
  }
  return URL.createObjectURL(new Blob([bytes], { type: "audio/wav" }))
}
