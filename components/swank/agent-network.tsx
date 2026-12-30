"use client"

import * as React from "react"
import { Hand, Wrench } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type NetNode = { id: string; label: string; kind: "agent" | "tool"; x: number; y: number; icon?: React.ReactNode; asks?: string }

export type AgentNetworkProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Positions are in a 100 by 60 field. */ nodes: NetNode[]
  links: [string, string][]
  /** Links in use, as "from-to". */ active?: string[]
  onAnswer?: (id: string) => void
  /** The answer on the button. */ answer?: string
}

export function AgentNetwork({ nodes, links, active = [], onAnswer, answer = "Allow", className, ...props }: AgentNetworkProps) {
  const field = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState({ width: 600, height: 300 })
  const [over, setOver] = React.useState<string>()
  React.useLayoutEffect(() => {
    const read = () => setSize({ width: field.current!.clientWidth, height: field.current!.clientHeight })
    read()
    const observer = new ResizeObserver(read)
    observer.observe(field.current!)
    return () => observer.disconnect()
  }, [])
  const slim = size.width < 440
  const at = (id: string) => {
    const node = nodes.find((item) => item.id === id)!
    // Keeps whole boxes inside the field when it is narrow.
    const side = slim ? 32 : 46
    return { x: Math.min(size.width - side, Math.max(side, (node.x / 100) * size.width)), y: (node.y / 60) * size.height }
  }
  const near = (id: string) => !over || over === id || links.some((link) => link.includes(over) && link.includes(id))
  const ask = nodes.find((node) => node.asks)
  return (
    <div className={cn("w-full rounded-2xl bg-card p-2 text-[13px] shadow-xs ring-1 ring-border", className)} {...props}>
      <div ref={field} onMouseLeave={() => setOver(undefined)} className="relative aspect-[2/1] min-h-72 w-full">
        <svg aria-hidden width={size.width} height={size.height} fill="none" className="absolute inset-0">
          {links.map(([a, b]) => {
            const [from, to] = [at(a), at(b)]
            const on = active.includes(`${a}-${b}`)
            const mid = (from.y + to.y) / 2
            const d = `M${from.x} ${from.y}C${from.x} ${mid} ${to.x} ${mid} ${to.x} ${to.y}`
            return (
              <g key={`${a}-${b}`} className={cn("transition-opacity duration-200", over && over !== a && over !== b && "opacity-25")}>
                <path d={d} strokeWidth="1.5" className={cn("transition-[stroke] duration-300", on ? tones.blue.stroke : "stroke-foreground/18")} />
                {on && (
                  <circle r="3" className="fill-blue-500 motion-reduce:hidden">
                    <animateMotion dur="0.9s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            )
          })}
        </svg>
        {nodes.map((node) => {
          const busy = active.some((link) => link === `${node.id}` || links.some(([a, b]) => link === `${a}-${b}` && (a === node.id || b === node.id)))
          const { x, y } = at(node.id)
          return (
            <div
              key={node.id}
              onMouseEnter={() => setOver(node.id)}
              style={{ left: x, top: y }}
              className={cn(
                "absolute flex -translate-1/2 items-center bg-card whitespace-nowrap ring-1 ring-border transition-[box-shadow,opacity] duration-200 [&_svg]:shrink-0",
                node.kind === "agent" ? "h-10 gap-2 rounded-xl pr-3.5 pl-2.5 font-medium shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_16px_-6px_rgb(0_0_0/0.12)]" : "h-8 gap-1.5 rounded-full pr-3 pl-2.5 text-xs shadow-xs",
                slim && (node.kind === "agent" ? "h-9 gap-1.5 rounded-[10px] pr-2.5 pl-2 text-xs" : "h-7 gap-1 pr-2 pl-1.5 text-[11px]"),
                busy && "ring-blue-500",
                node.kind === "agent" && busy && "ring-2",
                node.asks && "ring-2 ring-amber-500",
                !near(node.id) && "opacity-40"
              )}
            >
              {node.kind === "agent" ? (
                <AgentMark name={node.label} working={busy} className={slim ? "size-4" : "size-5"} />
              ) : (
                <span aria-hidden className="text-muted-foreground [&_svg]:size-3.5">
                  {node.icon ?? <Wrench />}
                </span>
              )}
              {node.label}
            </div>
          )
        })}
      </div>
      {onAnswer && (
        <div role="status" className={cn("mt-1 flex min-h-11 items-center gap-2.5 rounded-xl py-1.5 pr-1.5 pl-3.5 transition-colors", ask ? "bg-amber-500/12" : "bg-muted/50 text-muted-foreground")}>
          {ask ? (
            <>
              <Hand aria-hidden className="size-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <span className="min-w-0 flex-1 leading-4.5">
                <span className="font-medium">{ask.label}</span> {ask.asks}
              </span>
              <SwankButton onClick={() => onAnswer(ask.id)}>{answer}</SwankButton>
            </>
          ) : (
            "No open questions"
          )}
        </div>
      )}
    </div>
  )
}
