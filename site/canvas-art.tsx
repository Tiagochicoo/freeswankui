import * as React from "react"
import { ArrowLeft, Check, ChevronRight, Heart, MapPin, Search, Star } from "lucide-react"

import { cn } from "@/lib/utils"

import { images } from "./sample-images"

/** Things to lay out in the canvas demos. All of it scales with its box, so it can be resized. */

const [dunes, lake, pines, violet, canyon, winter, fields, bay] = images
export const photos = { dunes, lake, pines, violet, canyon, winter, fields, bay }
export type PhotoName = keyof typeof photos

/** A board with a fixed drawing size that shrinks to fit narrow screens. Children get the zoom. */
export function Scene({
  width = 672,
  height = 360,
  crop,
  className,
  children,
}: {
  width?: number
  height?: number
  /** The part to show on phones, where the whole board would be too small. */
  crop?: { x: number; width: number }
  className?: string
  children: React.ReactNode | ((zoom: number) => React.ReactNode)
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const [space, setSpace] = React.useState(width)
  const part = crop && space < 480 ? crop : { x: 0, width }
  const zoom = space / part.width
  React.useEffect(() => {
    const observer = new ResizeObserver(() => box.current?.clientWidth && setSpace(box.current.clientWidth))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={box}
      className={cn("relative mx-auto w-full overflow-hidden rounded-2xl bg-muted/50 ring-1 ring-border/70 dark:bg-muted/25", className)}
      style={{ maxWidth: width, aspectRatio: `${part.width} / ${height}` }}
    >
      <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `translateX(${-part.x * zoom}px) scale(${zoom})` }}>
        {typeof children === "function" ? children(zoom) : children}
      </div>
    </div>
  )
}

export function Photo({ name, className, style }: { name: PhotoName; className?: string; style?: React.CSSProperties }) {
  return <img src={photos[name].src} alt={photos[name].alt} draggable={false} className={cn("size-full object-cover select-none", className)} style={style} />
}

/** The soft shadow of a sheet that lies on the board. */
export const sheet = "bg-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_4px_rgb(0_0_0/0.08),0_18px_40px_-16px_rgb(0_0_0/0.35)]"

export function Poster({ photo = "dunes", hide = [], className }: { photo?: PhotoName; hide?: string[]; className?: string }) {
  const show = (part: string) => !hide.includes(part)
  return (
    <div className={cn("@container size-full", className)}>
      <div className={cn("relative size-full overflow-hidden text-[#2b1a12]", show("paper") ? "bg-[#f4e9da]" : "bg-white")}>
        {show("photo") && (
          <div className="absolute inset-x-[6cqw] top-[6cqw] h-[58%] overflow-hidden rounded-[1.5cqw]">
            <Photo name={photo} />
          </div>
        )}
        {show("title") && (
          <p className="absolute top-[66%] left-[6cqw] text-[17cqw] leading-[0.84] font-semibold tracking-[-0.06em]">
            Dune
            <br />
            Hours
          </p>
        )}
        {show("stamp") && (
          <span className="absolute top-[52%] right-[10cqw] flex size-[21cqw] rotate-12 flex-col items-center justify-center rounded-full bg-[#d9532c] text-[4cqw] leading-[1.15] font-semibold text-white shadow-[0_1cqw_2cqw_-0.5cqw_rgb(0_0_0/0.4)]">
            Free
            <span>entry</span>
          </span>
        )}
        {show("details") && (
          <p className="absolute right-[6cqw] bottom-[6cqw] text-right text-[4cqw] leading-[1.35] font-medium">
            Open-air films
            <br />
            14 to 16 August
          </p>
        )}
      </div>
    </div>
  )
}

/** Screens of an app for renting mountain huts. */
export function AppScreen({ step }: { step: "browse" | "hut" | "booked" | "search" }) {
  const button = "flex h-[13cqw] items-center justify-center rounded-[4cqw] bg-[#1f5c46] text-[5cqw] font-medium text-white"
  return (
    <div className="@container size-full">
      <div className="relative flex size-full flex-col overflow-hidden bg-white text-[5cqw] leading-[1.35] text-neutral-900">
        {step === "browse" && (
          <div className="flex flex-1 flex-col gap-[4cqw] px-[6cqw] pt-[9cqw]">
            <p className="text-[9cqw] leading-[1.05] font-semibold tracking-[-0.04em]">
              Huts for
              <br />
              this weekend
            </p>
            <span className="flex h-[11cqw] items-center gap-[2cqw] rounded-full bg-neutral-100 px-[4cqw] text-[4.5cqw] text-neutral-500">
              <Search className="size-[5cqw]" /> Where to?
            </span>
            {(["pines", "winter"] as const).map((name, i) => (
              <div key={name}>
                <div className="relative h-[53cqw] overflow-hidden rounded-[5cqw]">
                  <Photo name={name} />
                  <Heart className="absolute top-[3cqw] right-[3cqw] size-[6cqw] text-white" fill={i ? "none" : "white"} />
                </div>
                <p className="mt-[2cqw] flex justify-between font-medium">
                  {["Larch Hut", "Pass Cabin"][i]} <span className="tabular-nums">{["€64", "€82"][i]}</span>
                </p>
              </div>
            ))}
          </div>
        )}
        {step === "hut" && (
          <>
            <div className="relative h-[46%]">
              <Photo name="pines" />
              <span className="absolute top-[7cqw] left-[5cqw] flex size-[10cqw] items-center justify-center rounded-full bg-white/90">
                <ArrowLeft className="size-[5cqw]" />
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-[3cqw] p-[6cqw]">
              <p className="text-[8cqw] leading-none font-semibold tracking-[-0.04em]">Larch Hut</p>
              <p className="flex items-center gap-[1.5cqw] text-[4.5cqw] text-neutral-500">
                <Star className="size-[4.5cqw] text-amber-500" fill="currentColor" /> 4.9 from 212 guests
              </p>
              <p className="text-[4.5cqw] text-neutral-600">Sleeps four, with a wood stove and a view of the valley.</p>
              <p className="flex flex-wrap gap-[2cqw] text-[4.2cqw] font-medium">
                {["Stove", "Lake", "Dogs welcome"].map((word) => (
                  <span key={word} className="rounded-full bg-[#e4efe9] px-[3cqw] py-[1cqw] text-[#1f5c46]">
                    {word}
                  </span>
                ))}
              </p>
              <span className={cn(button, "mt-auto")}>Book for €64</span>
            </div>
          </>
        )}
        {step === "search" && (
          <div className="flex flex-1 flex-col gap-[3cqw] px-[6cqw] pt-[9cqw]">
            <p className="text-[8cqw] leading-none font-semibold tracking-[-0.04em]">Pick your dates</p>
            <div className="mt-[2cqw] grid grid-cols-7 gap-y-[1.5cqw] text-center text-[4.2cqw] tabular-nums">
              {Array.from({ length: 28 }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    "py-[1.7cqw]",
                    i > 9 && i < 14 && "bg-[#dcebe3]",
                    (i === 10 || i === 13) && "bg-[#1f5c46] text-white",
                    i === 10 && "rounded-l-full",
                    i === 13 && "rounded-r-full"
                  )}
                >
                  {i + 1}
                </span>
              ))}
            </div>
            {["2 adults", "1 child", "No pets"].map((row) => (
              <p key={row} className="flex items-center justify-between border-t border-neutral-200 pt-[3cqw]">
                {row} <ChevronRight className="size-[5cqw] text-neutral-400" />
              </p>
            ))}
            <span className={cn(button, "mt-auto mb-[8cqw]")}>Show 18 huts</span>
          </div>
        )}
        {step === "booked" && (
          <div className="flex min-h-0 flex-1 flex-col items-center gap-[3cqw] bg-[#1f5c46] px-[6cqw] pt-[16cqw] text-center text-white">
            <span className="flex size-[22cqw] shrink-0 items-center justify-center rounded-full bg-white text-[#1f5c46]">
              <Check className="size-[12cqw]" strokeWidth={2.5} />
            </span>
            <p className="mt-[3cqw] text-[9cqw] leading-[1.05] font-semibold tracking-[-0.04em]">You are going to Larch Hut</p>
            <p className="text-[4.5cqw] text-white/80">11 to 14 March, two nights by the stove.</p>
            <div className="min-h-0 w-full flex-1 overflow-hidden rounded-[5cqw]">
              <Photo name="fields" />
            </div>
            <span className="mb-[8cqw] flex h-[13cqw] w-full shrink-0 items-center justify-center rounded-[4cqw] bg-white font-medium text-[#1f5c46]">See the route</span>
          </div>
        )}
      </div>
    </div>
  )
}

/** A landing page for the same huts. */
export function HutPage({ className }: { className?: string }) {
  return (
    <div className={cn("@container size-full", className)}>
      <div className="flex size-full flex-col overflow-hidden bg-white text-[1.9cqw] leading-[1.4] text-neutral-900">
        <div className="flex h-[7cqw] shrink-0 items-center gap-[3cqw] px-[4cqw] font-medium">
          <span className="mr-auto text-[2.4cqw] font-semibold tracking-[-0.03em] text-[#1f5c46]">Pinefold</span>
          <span>Huts</span>
          <span>Routes</span>
          <span className="rounded-full bg-neutral-900 px-[2cqw] py-[0.6cqw] text-white">Sign in</span>
        </div>
        <div className="relative mx-[2cqw] h-[31cqw] shrink-0 overflow-hidden rounded-[2cqw]">
          <Photo name="pines" />
          <div className="absolute inset-0 bg-linear-to-r from-black/55 to-transparent" />
          <div className="absolute bottom-[3cqw] left-[3cqw] text-white">
            <p className="text-[6cqw] leading-[0.95] font-semibold tracking-[-0.05em]">
              Wake up above
              <br />
              the tree line
            </p>
            <span className="mt-[1.8cqw] inline-block rounded-full bg-white px-[2.4cqw] py-[1cqw] font-medium text-neutral-900">Find a hut</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[2cqw] p-[2cqw]">
          {(["lake", "winter", "fields"] as const).map((name, i) => (
            <div key={name}>
              <div className="h-[13cqw] overflow-hidden rounded-[1.5cqw]">
                <Photo name={name} />
              </div>
              <p className="mt-[1cqw] flex justify-between font-medium">
                {["Lake House", "Pass Cabin", "Hay Barn"][i]} <span className="tabular-nums">{["€96", "€82", "€48"][i]}</span>
              </p>
              <p className="flex items-center gap-[0.5cqw] text-neutral-500">
                <MapPin className="size-[1.8cqw]" /> {["2 hours away", "3 hours away", "40 min away"][i]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** One shot of a storyboard, with its number and what happens. */
export function Shot({ photo, number, text, crop }: { photo: PhotoName; number: number; text: string; crop?: string }) {
  return (
    <div className="@container size-full">
      <div className={cn("flex size-full flex-col rounded-[4cqw] p-[4cqw]", sheet)}>
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-[2cqw]">
          <Photo name={photo} style={crop ? { transform: crop } : undefined} />
          <span className="absolute top-[3cqw] left-[3cqw] rounded-[1.5cqw] bg-black/65 px-[3cqw] text-[7cqw] leading-[1.6] font-semibold text-white tabular-nums">
            {number}
          </span>
        </div>
        <p className="truncate pt-[3cqw] text-[8cqw] leading-[1.3] font-medium text-neutral-800">{text}</p>
      </div>
    </div>
  )
}

/** Furniture seen from above. `color` is the fabric or the wood. */
export function Furniture({ kind, color = "#c9b59b" }: { kind: "sofa" | "table" | "chair" | "rug" | "plant" | "bed" | "desk"; color?: string }) {
  const id = React.useId()
  const dark = `color-mix(in oklab, ${color} 82%, black)`
  const light = `color-mix(in oklab, ${color} 82%, white)`
  const soft = { filter: "drop-shadow(0 2px 3px rgb(0 0 0 / 0.28))" }
  const svg = "block size-full overflow-visible"
  if (kind === "sofa")
    return (
      <svg viewBox="0 0 200 90" preserveAspectRatio="none" className={svg} style={soft}>
        <linearGradient id={id} x2="0" y2="1">
          <stop offset="0" style={{ stopColor: light }} />
          <stop offset="1" style={{ stopColor: color }} />
        </linearGradient>
        <rect width="200" height="90" rx="14" style={{ fill: dark }} />
        <rect x="6" y="4" width="188" height="22" rx="10" fill={`url(#${id})`} />
        <rect x="4" y="16" width="20" height="70" rx="10" fill={`url(#${id})`} />
        <rect x="176" y="16" width="20" height="70" rx="10" fill={`url(#${id})`} />
        {[26, 76, 126].map((x) => (
          <rect key={x} x={x} y="28" width="48" height="58" rx="8" fill={`url(#${id})`} style={{ stroke: dark }} strokeWidth="1" />
        ))}
        <rect x="32" y="22" width="34" height="24" rx="7" fill="#fbf6ee" transform="rotate(-9 49 34)" />
        <rect x="137" y="22" width="32" height="24" rx="7" fill="#e0a458" transform="rotate(8 153 34)" />
      </svg>
    )
  if (kind === "bed")
    return (
      <svg viewBox="0 0 120 150" preserveAspectRatio="none" className={svg} style={soft}>
        <rect width="120" height="150" rx="6" style={{ fill: dark }} />
        <rect x="5" y="8" width="110" height="137" rx="6" fill="#f8f5ef" />
        <rect x="12" y="14" width="44" height="28" rx="8" fill="#fff" stroke="#ddd6c9" />
        <rect x="64" y="14" width="44" height="28" rx="8" fill="#fff" stroke="#ddd6c9" />
        <path d="M5 58Q60 48 115 58V139Q115 145 109 145H11Q5 145 5 139Z" style={{ fill: color }} />
        <path d="M5 58Q60 48 115 58V70Q60 60 5 70Z" style={{ fill: light }} />
      </svg>
    )
  if (kind === "plant")
    return (
      <svg viewBox="0 0 60 60" className={svg} style={soft}>
        <circle cx="30" cy="30" r="13" fill="#b7704a" />
        <circle cx="30" cy="30" r="10" fill="#4b3425" />
        {[0, 51, 103, 154, 206, 257, 309].map((turn, i) => (
          <path key={turn} d="M30 30Q20 14 30 2Q40 14 30 30Z" fill={i % 2 ? "#3f7d4f" : "#5a9b64"} transform={`rotate(${turn} 30 30)`} />
        ))}
      </svg>
    )
  if (kind === "rug")
    return (
      <svg viewBox="0 0 200 130" preserveAspectRatio="none" className={svg}>
        <rect width="200" height="130" rx="4" style={{ fill: color }} />
        <rect x="8" y="8" width="184" height="114" rx="2" fill="none" style={{ stroke: dark }} strokeWidth="2" strokeDasharray="6 4" />
        <path d="M100 26L160 65L100 104L40 65Z" fill="none" style={{ stroke: light }} strokeWidth="5" />
      </svg>
    )
  if (kind === "chair")
    return (
      <svg viewBox="0 0 60 60" preserveAspectRatio="none" className={svg} style={soft}>
        <rect width="60" height="60" rx="14" style={{ fill: dark }} />
        <rect x="8" y="16" width="44" height="40" rx="9" style={{ fill: color }} />
        <rect x="4" y="3" width="52" height="15" rx="7.5" style={{ fill: light }} />
      </svg>
    )
  return (
    <svg viewBox="0 0 120 80" preserveAspectRatio="none" className={svg} style={soft}>
      <linearGradient id={id} x2="1" y2="1">
        <stop offset="0" style={{ stopColor: light }} />
        <stop offset="1" style={{ stopColor: color }} />
      </linearGradient>
      <rect width="120" height="80" rx={kind === "table" ? 40 : 5} fill={`url(#${id})`} style={{ stroke: dark }} />
      {kind === "desk" ? (
        <>
          <rect x="38" y="10" width="44" height="28" rx="2" fill="#2a2d33" />
          <rect x="42" y="44" width="36" height="12" rx="2" fill="#eceae6" />
        </>
      ) : (
        <>
          <circle cx="44" cy="40" r="10" fill="#f8f5ef" />
          <circle cx="76" cy="36" r="6" fill="#d7dfe2" />
        </>
      )}
    </svg>
  )
}

/** The walls, a door and two windows around a room, 1 unit to a pixel. */
export function Walls({ width, height, split }: { width: number; height: number; split?: number }) {
  return (
    <svg aria-hidden width={width} height={height} className="absolute top-0 left-0 overflow-visible" fill="none">
      <rect width={width} height={height} className="fill-white/80 dark:fill-white/6" />
      <g className="stroke-neutral-700 dark:stroke-neutral-400" strokeWidth="8">
        <path d={`M${width - 90} ${height}H${width}V0H0V${height}H${width - 150}`} strokeLinecap="square" />
        {split && <path d={`M${split} 0V${height * 0.42}M${split} ${height * 0.72}V${height}`} />}
      </g>
      <g className="stroke-sky-200 dark:stroke-sky-300/70" strokeWidth="4">
        <path d={`M${width * 0.12} 0H${width * 0.36}M${width * 0.68} 0H${width * 0.9}`} />
      </g>
      <g className="stroke-neutral-500/70" strokeWidth="1">
        <path d={`M${width - 90} ${height}V${height - 60}A60 60 0 0 0 ${width - 150} ${height}`} />
      </g>
    </svg>
  )
}
