import * as React from "react"
import { Check, Copy } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"
import { useCopy } from "./ui"

const token =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*|\/?>)|\b(import|from|export|default|function|const|let|return|type|if|else|for|of|in|new|async|await|typeof|as|satisfies|true|false|null|undefined)\b/g
const colors = [
  "text-muted-foreground",
  "text-emerald-700 dark:text-emerald-400",
  "text-blue-700 dark:text-blue-400",
  "text-fuchsia-700 dark:text-fuchsia-400",
]

/** Light TSX coloring. It only has to read well, so it is a single pattern and not a parser. */
function highlight(code: string) {
  const out: React.ReactNode[] = []
  let end = 0
  for (const match of code.matchAll(token)) {
    if (match.index > end) out.push(code.slice(end, match.index))
    const group = match.slice(1).findIndex((part) => part !== undefined)
    out.push(<span key={match.index} className={colors[group]}>{match[0]}</span>)
    end = match.index + match[0].length
  }
  out.push(code.slice(end))
  return out
}

export function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [copied, copy] = useCopy()
  return (
    <SwankButton variant="ghost" size="icon-sm" aria-label={copied ? "Copied" : label} onClick={() => copy(text)} className={className}>
      {copied ? <Check /> : <Copy />}
    </SwankButton>
  )
}

/** Pass `code`, or `load` to fetch it when the block is first shown. Long code starts folded. */
export function CodeBlock({ code, load, fold = false, plain = false, className }: { code?: string; load?: () => Promise<string>; fold?: boolean; plain?: boolean; className?: string }) {
  const [loaded, setLoaded] = React.useState("")
  const [open, setOpen] = React.useState(!fold)
  React.useEffect(() => {
    let live = true
    load?.().then((source) => live && setLoaded(source))
    return () => {
      live = false
    }
  }, [load])
  const text = (code ?? loaded).trim()
  const nodes = React.useMemo(() => (plain ? text : highlight(text)), [text, plain])
  const folded = !open && text.split("\n").length > 12
  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-muted/60 dark:bg-card", className)}>
      <CopyButton text={text} label="Copy code" className="absolute top-2 right-2 z-10 bg-muted dark:bg-card" />
      <pre
        tabIndex={folded ? -1 : 0}
        className={cn("overflow-auto p-4 pr-12 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset", folded ? "max-h-44 overflow-hidden" : "max-h-[32rem]")}
      >
        <code>{nodes}</code>
      </pre>
      {folded && (
        <div className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-t from-muted via-muted/80 to-transparent pb-4 dark:from-card dark:via-card/80">
          <SwankButton size="sm" onClick={() => setOpen(true)}>Show all code</SwankButton>
        </div>
      )}
    </div>
  )
}
