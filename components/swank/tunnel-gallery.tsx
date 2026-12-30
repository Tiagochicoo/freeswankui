import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-tunnel { 0% { transform: translate(-50%, -50%) translate3d(var(--swank-x), var(--swank-y), -2600px); opacity: 0 } 25% { opacity: 1 } 88% { opacity: 1 } 100% { transform: translate(-50%, -50%) translate3d(var(--swank-x), var(--swank-y), 420px); opacity: 0 } }"

/** Pictures that fly toward you out of the distance. They wait while the pointer is over them. */
export function TunnelGallery({ images, speed = 1, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { images: { src: string; alt: string }[]; speed?: number }) {
  const count = Math.max(14, images.length)
  const seconds = 16 / Math.max(0.01, speed)
  return (
    <div className={cn("group/tunnel relative h-88 w-full overflow-hidden [perspective:560px]", className)} {...props}>
      <style href="swank-tunnel" precedence="default">{keyframes}</style>
      {Array.from({ length: count }, (_, i) => {
        const angle = i * 2.4
        return (
          <img
            key={i}
            src={images[i % images.length].src}
            alt={i < images.length ? images[i].alt : ""}
            draggable={false}
            className="absolute top-1/2 left-1/2 h-48 w-36 animate-[swank-tunnel_linear_infinite] rounded-xl object-cover shadow-xl group-hover/tunnel:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]"
            style={{ "--swank-x": `${Math.round(Math.cos(angle) * 330)}px`, "--swank-y": `${Math.round(Math.sin(angle) * 190)}px`, animationDuration: `${seconds}s`, animationDelay: `${(-seconds * i) / count}s` } as React.CSSProperties}
          />
        )
      })}
    </div>
  )
}
