"use client"

import * as React from "react"
import { Download } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

// Error correction words per block and number of blocks for versions 1 to 40, from the QR standard.
const correction = {
  low: {
    bits: 1,
    words: [
      7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30,
      30, 30, 30, 30,
    ],
    blocks: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  },
  medium: {
    bits: 0,
    words: [
      10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28,
      28, 28, 28, 28,
    ],
    blocks: [
      1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47,
      49,
    ],
  },
  high: {
    bits: 2,
    words: [
      17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30,
      30, 30, 30, 30,
    ],
    blocks: [
      1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74,
      77, 81,
    ],
  },
}

export type QrStrength = keyof typeof correction

const times = (x: number, y: number) => {
  let out = 0
  for (let i = 7; i >= 0; i--) out = (out << 1) ^ ((out >>> 7) * 0x11d) ^ (((y >>> i) & 1) * x)
  return out
}
/** The check words for one block of data. */
function checkWords(data: number[], count: number) {
  const divisor: number[] = Array.from({ length: count }, (_, i) => (i === count - 1 ? 1 : 0))
  let root = 1
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < count; j++) divisor[j] = times(divisor[j], root) ^ (divisor[j + 1] ?? 0)
    root = times(root, 2)
  }
  const rest = divisor.map(() => 0)
  for (const word of data) {
    const factor = word ^ rest.shift()!
    rest.push(0)
    divisor.forEach((part, i) => (rest[i] ^= times(part, factor)))
  }
  return rest
}
const masks: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
]

/** Lower is easier to scan: it counts long runs, solid squares, shapes like a corner mark, and an uneven mix. */
function roughness(grid: boolean[][]) {
  const size = grid.length
  let score = 0
  let dark = 0
  for (const turned of [false, true]) {
    for (let a = 0; a < size; a++) {
      let run = 0
      let line = ""
      for (let b = 0; b < size; b++) {
        const now = turned ? grid[b][a] : grid[a][b]
        const before = b > 0 && (turned ? grid[b - 1][a] : grid[a][b - 1])
        run = b > 0 && now === before ? run + 1 : 1
        if (run === 5) score += 3
        else if (run > 5) score++
        line += now ? 1 : 0
        if (!turned && now) dark++
        if (!turned && a && b && now === before && now === grid[a - 1][b] && now === grid[a - 1][b - 1]) score += 3
      }
      for (let b = 0; b <= size - 11; b++) if (["10111010000", "00001011101"].includes(line.slice(b, b + 11))) score += 40
    }
  }
  return score + Math.floor(Math.abs((dark / size / size) * 100 - 50) / 5) * 10
}

/** The squares of the code, row by row. True is dark. Throws when the text does not fit. */
export function qrSquares(text: string, strength: QrStrength = "medium"): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)]
  const { bits: levelBits, words, blocks } = correction[strength]
  const rawWords = (v: number) => {
    const marks = Math.floor(v / 7) + 2
    return Math.floor(((16 * v + 128) * v + 64 - (v > 1 ? (25 * marks - 10) * marks - 55 : 0) - (v > 6 ? 36 : 0)) / 8)
  }
  const room = (v: number) => rawWords(v) - words[v - 1] * blocks[v - 1]
  const version = Array.from({ length: 40 }, (_, i) => i + 1).find((v) => 4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= room(v) * 8)
  if (!version) throw new Error("This text is too long for a QR code.")

  // The data: a marker for bytes, the length, the bytes, then padding.
  const stream: number[] = []
  const put = (value: number, length: number) => {
    for (let i = length - 1; i >= 0; i--) stream.push((value >>> i) & 1)
  }
  put(4, 4)
  put(bytes.length, version < 10 ? 8 : 16)
  bytes.forEach((byte) => put(byte, 8))
  put(0, Math.min(4, room(version) * 8 - stream.length))
  put(0, (8 - (stream.length % 8)) % 8)
  const data = Array.from({ length: stream.length / 8 }, (_, i) => parseInt(stream.slice(i * 8, i * 8 + 8).join(""), 2))
  for (let pad = 0xec; data.length < room(version); pad ^= 0xec ^ 0x11) data.push(pad)

  // Split into blocks, add check words, and weave the blocks together.
  const count = blocks[version - 1]
  const check = words[version - 1]
  const raw = rawWords(version)
  const short = count - (raw % count)
  const each = Math.floor(raw / count) - check
  const parts: { data: number[]; check: number[] }[] = []
  for (let i = 0, at = 0; i < count; i++) {
    const own = data.slice(at, at + each + (i < short ? 0 : 1))
    at += own.length
    parts.push({ data: own, check: checkWords(own, check) })
  }
  const woven: number[] = []
  for (let i = 0; i <= each; i++) for (const part of parts) if (i < part.data.length) woven.push(part.data[i])
  for (let i = 0; i < check; i++) for (const part of parts) woven.push(part.check[i])

  const size = version * 4 + 17
  const grid = Array.from({ length: size }, () => Array<boolean>(size).fill(false))
  const fixed = Array.from({ length: size }, () => Array<boolean>(size).fill(false))
  const set = (x: number, y: number, dark: boolean) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return
    grid[y][x] = dark
    fixed[y][x] = true
  }
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0)
    set(i, 6, i % 2 === 0)
  }
  for (const [cx, cy] of [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ])
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const far = Math.max(Math.abs(dx), Math.abs(dy))
        set(cx + dx, cy + dy, far !== 2 && far !== 4)
      }
  if (version > 1) {
    const marks = Math.floor(version / 7) + 2
    const step = version === 32 ? 26 : Math.ceil((version * 4 + 4) / (marks * 2 - 2)) * 2
    const spots = [6, ...Array.from({ length: marks - 1 }, (_, i) => size - 7 - i * step).reverse()]
    spots.forEach((x, i) =>
      spots.forEach((y, j) => {
        if ((i === 0 && j === 0) || (i === 0 && j === marks - 1) || (i === marks - 1 && j === 0)) return
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
      })
    )
  }
  if (version > 6) {
    let rest = version
    for (let i = 0; i < 12; i++) rest = (rest << 1) ^ ((rest >>> 11) * 0x1f25)
    const all = (version << 12) | rest
    for (let i = 0; i < 18; i++) {
      const [a, b] = [size - 11 + (i % 3), Math.floor(i / 3)]
      set(a, b, ((all >>> i) & 1) === 1)
      set(b, a, ((all >>> i) & 1) === 1)
    }
  }
  const format = (mask: number) => {
    const info = (levelBits << 3) | mask
    let rest = info
    for (let i = 0; i < 10; i++) rest = (rest << 1) ^ ((rest >>> 9) * 0x537)
    const all = ((info << 10) | rest) ^ 0x5412
    const bit = (i: number) => ((all >>> i) & 1) === 1
    for (let i = 0; i < 15; i++) {
      // One copy around the top left mark, the other split between the other two.
      if (i < 6) set(8, i, bit(i))
      else if (i === 6) set(8, 7, bit(i))
      else if (i === 7) set(8, 8, bit(i))
      else if (i === 8) set(7, 8, bit(i))
      else set(14 - i, 8, bit(i))
      if (i < 8) set(size - 1 - i, 8, bit(i))
      else set(8, size - 15 + i, bit(i))
    }
    set(8, size - 8, true)
  }
  format(0)

  let next = 0
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let i = 0; i < size; i++)
      for (const x of [right, right - 1]) {
        const y = ((right + 1) & 2) === 0 ? size - 1 - i : i
        if (fixed[y][x] || next >= woven.length * 8) continue
        grid[y][x] = ((woven[next >>> 3] >>> (7 - (next & 7))) & 1) === 1
        next++
      }
  }
  const flip = (mask: number) => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && masks[mask](x, y)) grid[y][x] = !grid[y][x]
  }
  let best = { mask: 0, score: Infinity }
  for (let mask = 0; mask < 8; mask++) {
    flip(mask)
    format(mask)
    const score = roughness(grid)
    if (score < best.score) best = { mask, score }
    flip(mask)
  }
  flip(best.mask)
  format(best.mask)
  return grid
}

export type QrCodeProps = {
  /** What a phone reads, usually a full link. */
  value: string
  /** What the code is for, such as "Link to the menu". */
  label: string
  /** Width and height in pixels, with the white edge scanners need. */
  size?: number
  look?: "round" | "square"
  /** Color of the squares. Keep it dark, or phones can't read it. */
  color?: string
  /** Shown in the middle. The code repeats more of itself to make up for what the logo hides. */
  logo?: React.ReactNode
  /** Adds buttons to save the code. The logo is not part of the file. */
  downloads?: boolean
  className?: string
}

const ringPath = (x: number, y: number, side: number, r: number) =>
  `M${x + r} ${y}h${side - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${side - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(side - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(side - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`

/** Always dark on white, also in dark mode, because many phones can't read the reverse. */
export function QrCode({ value, label, size = 200, look = "round", color = "#0a0a0a", logo, downloads, className }: QrCodeProps) {
  const drawing = React.useRef<SVGSVGElement>(null)
  const code = React.useMemo(() => {
    try {
      return qrSquares(value, logo ? "high" : "medium")
    } catch {
      return null
    }
  }, [value, logo])
  if (!code)
    return (
      <p
        role="alert"
        className={cn("flex items-center justify-center rounded-2xl p-6 text-center text-[13px] text-muted-foreground ring-1 ring-border", className)}
        style={{ width: size, height: size }}
      >
        This text is too long for a code.
      </p>
    )
  const count = code.length
  const edge = 3
  const full = count + edge * 2
  const hole = logo ? Math.ceil(count * 0.24) : 0
  const from = (count - hole) / 2
  const corner = (x: number, y: number) => (x < 7 && y < 7) || (x > count - 8 && y < 7) || (x < 7 && y > count - 8)
  const on = (x: number, y: number) =>
    Boolean(code[y]?.[x]) && !corner(x, y) && !(hole && x + 1 > from && x < from + hole && y + 1 > from && y < from + hole)
  let path = ""
  for (let y = 0; y < count; y++)
    for (let x = 0; x < count; x++) {
      if (!on(x, y)) continue
      if (look === "square") {
        path += `M${x} ${y}h1v1h-1z`
        continue
      }
      // Corners are round only where no neighbor touches, so runs of squares join into bars.
      const [up, right, down, left] = [on(x, y - 1), on(x + 1, y), on(x, y + 1), on(x - 1, y)]
      const r = 0.5
      const [tl, tr, br, bl] = [!up && !left ? r : 0, !up && !right ? r : 0, !down && !right ? r : 0, !down && !left ? r : 0]
      path += `M${x + tl} ${y}H${x + 1 - tr}${tr ? `a${r} ${r} 0 0 1 ${r} ${r}` : ""}V${y + 1 - br}${br ? `a${r} ${r} 0 0 1 ${-r} ${r}` : ""}H${x + bl}${bl ? `a${r} ${r} 0 0 1 ${-r} ${-r}` : ""}V${y + tl}${tl ? `a${r} ${r} 0 0 1 ${r} ${-r}` : ""}z`
    }
  for (const [x, y] of [
    [0, 0],
    [count - 7, 0],
    [0, count - 7],
  ])
    path +=
      look === "round"
        ? ringPath(x, y, 7, 2.2) + ringPath(x + 1, y + 1, 5, 1.4) + ringPath(x + 2, y + 2, 3, 0.9)
        : `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}h5v5h-5zM${x + 2} ${y + 2}h3v3h-3z`

  const save = async (type: "svg" | "png") => {
    const file = new Blob([new XMLSerializer().serializeToString(drawing.current!)], { type: "image/svg+xml" })
    const link = document.createElement("a")
    link.download = `qr-code.${type}`
    link.href = URL.createObjectURL(file)
    if (type === "png") {
      const image = new Image()
      image.src = link.href
      await image.decode()
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = 1024
      canvas.getContext("2d")!.drawImage(image, 0, 0, 1024, 1024)
      URL.revokeObjectURL(link.href)
      link.href = canvas.toDataURL("image/png")
    }
    link.click()
    if (type === "svg") setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  return (
    <div className={cn("inline-flex max-w-full flex-col items-center gap-3", className)}>
      <div
        className="relative max-w-full overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgb(0_0_0/0.06),0_10px_28px_-12px_rgb(0_0_0/0.2)] ring-1 ring-black/8"
        style={{ width: size }}
      >
        <svg
          ref={drawing}
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={label}
          viewBox={`${-edge} ${-edge} ${full} ${full}`}
          width={1024}
          height={1024}
          shapeRendering={look === "square" ? "crispEdges" : undefined}
          className="block h-auto w-full"
        >
          <rect x={-edge} y={-edge} width={full} height={full} fill="#fff" />
          <path d={path} fill={color} fillRule="evenodd" />
        </svg>
        {logo && (
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 flex -translate-1/2 items-center justify-center"
            style={{ width: `${((hole - 1) / full) * 100}%`, height: `${((hole - 1) / full) * 100}%`, color }}
          >
            {logo}
          </span>
        )}
      </div>
      {downloads && (
        <div className="flex gap-1.5">
          <SwankButton size="sm" onClick={() => save("svg")}>
            <Download /> SVG
          </SwankButton>
          <SwankButton size="sm" onClick={() => save("png")}>
            <Download /> PNG
          </SwankButton>
        </div>
      )}
    </div>
  )
}
