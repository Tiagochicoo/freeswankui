import * as React from "react"

import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-wall { to { transform: translateY(-50%) } }"

/** A leaning wall of picture columns that slide in opposite directions. */
export function DriftWall({ images, columns = 4, duration = 36, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { images: { src: string; alt: string }[]; columns?: number; duration?: number }) {
  return (
    <div className={cn("group/wall relative h-88 w-full overflow-hidden [mask-image:linear-gradient(transparent,#000_18%,#000_82%,transparent)] [perspective:900px]", className)} {...props}>
      <style href="swank-wall" precedence="default">{keyframes}</style>
      <div className="absolute top-1/2 left-1/2 flex w-[115%] [transform:translate(-50%,-50%)_rotateX(28deg)_rotateY(-14deg)_rotateZ(12deg)] gap-3">
        {Array.from({ length: columns }, (_, column) => {
          const shift = Math.floor((column * images.length) / columns)
          const set = [...images.slice(shift), ...images.slice(0, shift)]
          return (
            <div key={column} className="flex-1" style={{ height: "160%" }}>
              <div className="motion-safe:animate-[swank-wall_linear_infinite] group-hover/wall:[animation-play-state:paused]" style={{ animationDuration: `${duration + column * 5}s`, animationDirection: column % 2 ? "reverse" : undefined }}>
                {[...set, ...set].map((image, i) => (
                  <img key={i} src={image.src} alt={column === 0 && i < images.length ? image.alt : ""} draggable={false} className="mb-3 aspect-[4/5] w-full rounded-xl object-cover" />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
