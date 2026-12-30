import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type SubwayStop = { x: number; y: number; label: string; /** Joins lines here. */ change?: boolean; done?: boolean; above?: boolean }
export type SubwayLine = { agent: string; tone: Tone; stations: SubwayStop[]; /** 0 to 1, where the train is. */ train?: number }

export function RunSubway({ lines, columns = 8, rows = 3, className }: { lines: SubwayLine[]; columns?: number; rows?: number; className?: string }) {
  const [w, h] = [100, 62]
  const px = (s: SubwayStop) => [s.x * w + 50, s.y * h + 34] as const
  const path = (stations: SubwayStop[]) =>
    stations
      .map((station, i) => {
        const [x, y] = px(station)
        if (!i) return `M${x} ${y}`
        const [a, b] = px(stations[i - 1])
        if (b === y) return `H${x}`
        const slope = Math.abs(y - b)
        const start = (a + x) / 2 - slope / 2
        return `H${start}L${start + slope} ${y}H${x}`
      })
      .join("")
  return (
    <div className={cn("w-full overflow-x-auto rounded-2xl bg-card p-3 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <svg
        role="img"
        aria-label={`Lines: ${lines.map((line) => line.agent).join(", ")}`}
        viewBox={`0 0 ${columns * w} ${rows * h + 10}`}
        className="w-full min-w-160"
      >
        {lines.map((line) => (
          <path
            key={line.agent}
            d={path(line.stations)}
            fill="none"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
            className={tones[line.tone].stroke}
          />
        ))}
        {lines.flatMap((line) =>
          line.stations.map((station) => {
            const [x, y] = px(station)
            return (
              <g key={`${line.agent}${station.label}${station.x}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={station.change ? 8 : 5}
                  strokeWidth={station.change ? 3 : 2.5}
                  className={cn(
                    "fill-card",
                    station.change ? "stroke-foreground" : tones[line.tone].stroke,
                    station.done && !station.change && "fill-foreground"
                  )}
                />
                <text x={x} y={station.above ? y - 17 : y + 25} textAnchor="middle" className="fill-foreground text-[12px]">
                  {station.label}
                </text>
              </g>
            )
          })
        )}
        {lines.map(
          (line) =>
            line.train !== undefined && (
              <g
                key={`${line.agent}-train`}
                style={{ offsetPath: `path("${path(line.stations)}")`, offsetDistance: `${line.train * 100}%` } as React.CSSProperties}
                className="transition-[offset-distance] duration-900 ease-in-out motion-reduce:transition-none"
              >
                <rect x="-13" y="-7" width="26" height="14" rx="5" strokeWidth="2" className={cn("fill-background", tones[line.tone].stroke)} />
                <path d="M-7 -1.500h4M-1 -1.500h4M5 -1.500h3" strokeWidth="3" className={tones[line.tone].stroke} />
              </g>
            )
        )}
      </svg>
      <ul className="flex flex-wrap gap-4 px-2 pb-1 max-sm:sticky max-sm:left-0 text-xs">
        {lines.map((line) => (
          <li key={line.agent} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("h-1.5 w-4 rounded-full", tones[line.tone].solid)} />
            {line.agent}
          </li>
        ))}
      </ul>
    </div>
  )
}
