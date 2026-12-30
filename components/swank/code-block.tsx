"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type CodeBlockProps = {
  code: string
  /** A file name or language for the header. */
  title?: string
  lineNumbers?: boolean
  /** Line numbers to highlight, starting at 1. */
  highlight?: number[]
  className?: string
}

const patterns: [RegExp, string][] = [
  [/^(\/\/.*|#.*|\/\*.*?\*\/)/, "text-muted-foreground"],
  [/^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)/, "text-emerald-700 dark:text-emerald-400"],
  [
    /^\b(import|from|export|default|const|let|function|return|if|else|for|while|new|await|async|type|class|def|in|true|false|null|undefined|None|True|False)\b/,
    "text-violet-700 dark:text-violet-400",
  ],
  [/^\b\d[\d_.]*\b/, "text-amber-700 dark:text-amber-400"],
  [/^[A-Za-z_$][\w$]*(?=\()/, "text-brand-700 dark:text-brand-400"],
  [/^[A-Za-z_$][\w$]*/, ""],
]

/** A tiny colorizer that covers most languages well enough for short samples. */
export function colorize(line: string) {
  const out: React.ReactNode[] = []
  let rest = line
  while (rest) {
    const hit = patterns.map(([pattern, className]) => [rest.match(pattern)?.[0], className] as const).find(([text]) => text)
    const text = hit?.[0] ?? rest[0]
    out.push(
      hit?.[1] ? (
        <span key={out.length} className={hit[1]}>
          {text}
        </span>
      ) : (
        text
      )
    )
    rest = rest.slice(text.length)
  }
  return out
}

export function CodeBlock({ code, title, lineNumbers = true, highlight = [], className }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)
  const lines = code.replace(/\n$/, "").split("\n")
  return (
    <figure className={cn("w-full min-w-0 overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <figcaption className="flex h-10 items-center justify-between border-b border-border/70 pr-1.5 pl-4 text-xs text-muted-foreground">
        <span className="font-mono">{title}</span>
        <SwankButton
          variant="ghost"
          size="icon-sm"
          aria-label={copied ? "Copied" : "Copy code"}
          onClick={async () => {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
        >
          {copied ? <Check /> : <Copy />}
        </SwankButton>
      </figcaption>
      <pre
        tabIndex={0}
        className="overflow-x-auto py-3 font-mono text-xs leading-5.5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <code className="block w-max min-w-full">
          {lines.map((line, i) => (
            <span
              key={i}
              className={cn(
                "flex border-l-2 border-transparent px-4",
                highlight.includes(i + 1) && "border-brand-600 bg-brand-500/8 dark:border-brand-400"
              )}
            >
              {lineNumbers && (
                <span aria-hidden className="mr-4 w-5 shrink-0 text-right text-muted-foreground/60 select-none">
                  {i + 1}
                </span>
              )}
              <span>{line ? colorize(line) : " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
