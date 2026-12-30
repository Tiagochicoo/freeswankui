import * as React from "react"
import { Pause, Play } from "lucide-react"

import { useStill } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-story { from { transform: scaleX(0) } to { transform: scaleX(1) } }"

/** Full height stories. Tap the sides or use the arrow keys to move, and hold to pause. */
export function StoryPlayer({ stories, seconds = 5, author, onEnd, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { 
  stories: { src: string; alt: string; title?: string; text?: string }[]
  seconds?: number
  /** Whose stories these are, at the top. */
  author?: { name: string; note?: string; avatar?: string }
  onEnd?: () => void
}) {
  const still = useStill()
  const [at, setAt] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const pressed = React.useRef(0)
  const story = stories[at]
  const go = (step: number) => {
    const next = at + step
    if (next >= stories.length && onEnd) return onEnd()
    setAt((next + stories.length) % stories.length)
  }
  const tap = (step: number) => () => {
    if (performance.now() - pressed.current < 300) go(step)
  }
  const side = { onPointerDown: () => { pressed.current = performance.now(); setHeld(true) }, className: "absolute inset-y-0 z-10 outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset rounded-[inherit]" }
  return (
    <div
      role="group"
      aria-roledescription="stories"
      aria-label={`Story ${at + 1} of ${stories.length}`}
      className={cn("relative isolate aspect-[9/16] w-56 overflow-hidden rounded-3xl bg-zinc-900 text-white shadow-[0_1px_2px_rgb(0_0_0/0.2),0_24px_44px_-18px_rgb(0_0_0/0.55)] select-none", className)}
      onPointerUp={() => setHeld(false)}
      onPointerLeave={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1)
        if (event.key === "ArrowLeft") go(-1)
      }}
      {...props}
    >
      <style href="swank-story" precedence="default">{keyframes}</style>
      {stories.map((one, i) => <img key={i} src={one.src} alt={i === at ? one.alt : ""} draggable={false} className={cn("absolute inset-0 size-full object-cover transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none", i === at ? "opacity-100" : "scale-106 opacity-0")} />)}
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-transparent via-40% to-black/75" />
      <span aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)]" />
      <div aria-hidden className="absolute inset-x-3 top-3 flex gap-1">
        {stories.map((_, i) => (
          <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
            <span
              key={i === at ? "now" : "then"}
              className="block size-full origin-left bg-white"
              onAnimationEnd={() => go(1)}
              style={i < at || (still && i === at) ? undefined : i > at ? { transform: "scaleX(0)" } : { animation: `swank-story ${seconds}s linear both`, animationPlayState: paused || held ? "paused" : "running" }}
            />
          </span>
        ))}
      </div>
      {author && (
        <p className="absolute top-7 left-3 flex max-w-[70%] items-center gap-2 text-[13px] leading-tight">
          <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/20 text-xs font-semibold ring-[1.5px] ring-white/80">{author.avatar ? <img src={author.avatar} alt="" className="size-full object-cover" /> : author.name[0]}</span>
          <span className="min-w-0"><span className="block truncate font-semibold">{author.name}</span>{author.note && <span className="block truncate text-xs text-white/85">{author.note}</span>}</span>
        </p>
      )}
      <button type="button" aria-label="Previous story" {...side} onClick={(event) => (event.detail ? tap(-1)() : go(-1))} className={cn(side.className, "left-0 w-1/3")} />
      <button type="button" aria-label="Next story" {...side} onClick={(event) => (event.detail ? tap(1)() : go(1))} className={cn(side.className, "right-0 w-2/3")} />
      {!still && (
        <button type="button" aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused((now) => !now)} className="absolute top-6 right-2 z-20 flex size-9 items-center justify-center rounded-full outline-none hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white">
          {paused ? <Play aria-hidden className="size-4 fill-current" /> : <Pause aria-hidden className="size-4 fill-current" />}
        </button>
      )}
      <div className="absolute inset-x-4 bottom-5" aria-live={paused ? "polite" : "off"}>
        {story.title && <p className="text-xl leading-tight font-semibold tracking-tight">{story.title}</p>}
        {story.text && <p className="mt-1 text-sm text-white/85">{story.text}</p>}
      </div>
    </div>
  )
}
