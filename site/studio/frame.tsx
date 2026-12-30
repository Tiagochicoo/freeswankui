import * as React from "react"

import { cn } from "@/lib/utils"
import { previewUrl, useSize, type Theme as Mode } from "../ui"

/** A live page in an iframe that wears the given theme. New colors land without a reload, so whatever someone opened stays open. */
export function ThemedFrame({ name, title, css, mode, width, still = false, className }: { name: string; title: string; css: string; mode: Mode; /** The screen width to lay the page out at. */ width: number; /** For a picture, not something to use. */ still?: boolean; className?: string }) {
  const [box, size] = useSize<HTMLDivElement>()
  const frame = React.useRef<HTMLIFrameElement>(null)
  const [ready, setReady] = React.useState(false)
  const first = React.useRef(mode)

  const dress = React.useCallback(() => {
    const doc = frame.current?.contentDocument
    if (!doc?.head) return
    doc.documentElement.dataset.studio = ""
    doc.documentElement.classList.toggle("dark", mode === "dark")
    doc.getElementById("site-theme")?.remove()
    const style = doc.getElementById("studio-theme") ?? doc.head.appendChild(Object.assign(doc.createElement("style"), { id: "studio-theme" }))
    if (style.textContent !== css) style.textContent = css
  }, [css, mode])
  React.useEffect(dress, [dress])

  const scale = size.width ? Math.min(1, size.width / width) : 0
  return (
    <div ref={box} className={cn("relative overflow-hidden bg-muted/40", className)}>
      {!ready && <div aria-hidden className="absolute inset-0 animate-pulse bg-muted/60 motion-reduce:animate-none" />}
      {scale > 0 && (
        <iframe
          ref={frame}
          title={title}
          src={previewUrl(name, first.current).replace("?frame=", "?frame=studio-")}
          tabIndex={still ? -1 : undefined}
          onLoad={() => {
            dress()
            setReady(true)
          }}
          className={cn("absolute top-0 left-0 origin-top-left transition-opacity duration-200", !ready && "opacity-0", still && "pointer-events-none")}
          style={{ width: size.width / scale, height: size.height / scale, transform: scale < 1 ? `scale(${scale})` : undefined }}
        />
      )}
    </div>
  )
}
