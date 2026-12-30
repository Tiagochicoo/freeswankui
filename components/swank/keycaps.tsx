import * as React from "react"

import { useEvery } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

/** Chunky keys that spell a word. They press themselves in turn, under the pointer and as the visitor types. */
export function Keycaps({ text, auto = true, listen = true, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { text: string; auto?: boolean; listen?: boolean }) {
  const keys = [...text]
  const [turn, setTurn] = React.useState(-1)
  const [typed, setTyped] = React.useState<string | null>(null)
  useEvery(190, auto, () => setTurn((now) => (now + 1) % (keys.length + 8)))
  React.useEffect(() => {
    if (!listen) return
    const press = (event: KeyboardEvent) => setTyped(event.type === "keydown" ? event.key.toLowerCase() : null)
    addEventListener("keydown", press)
    addEventListener("keyup", press)
    return () => {
      removeEventListener("keydown", press)
      removeEventListener("keyup", press)
    }
  }, [listen])
  return (
    <div role="img" aria-label={text} className={cn("flex flex-wrap justify-center gap-1.5 text-2xl", className)} {...props}>
      {keys.map((key, i) =>
        key === " " ? <span key={i} className="w-[1em]" /> : (
          <span key={i} aria-hidden data-down={turn === i || typed === key.toLowerCase() || undefined} className="group/key relative block size-[2.5em] rounded-[0.55em] bg-zinc-300 pb-[0.3em] shadow-[0_0.18em_0.3em_rgb(0_0_0/0.25)] select-none dark:bg-zinc-950 dark:ring-1 dark:ring-white/5">
            <span className="flex size-full items-center justify-center rounded-[0.5em] bg-linear-to-b from-white to-zinc-100 font-semibold text-zinc-800 uppercase shadow-[inset_0_-0.06em_0_rgb(0_0_0/0.08),inset_0_0.05em_0_white] transition-[translate,color] duration-100 group-hover/key:translate-y-[0.22em] group-data-down/key:translate-y-[0.22em] group-data-down/key:text-indigo-500 dark:from-zinc-700 dark:to-zinc-800 dark:text-zinc-100 dark:shadow-[inset_0_0.05em_0_rgb(255_255_255/0.15)] dark:group-data-down/key:text-indigo-300">
              {key}
            </span>
          </span>
        )
      )}
    </div>
  )
}
