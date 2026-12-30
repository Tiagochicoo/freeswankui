import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** Pictures climbing a slow spiral. Drag it, throw it or use the arrow keys. */
export function HelixGallery({ className, imageClassName, ...props }: SpinStageProps) {
  return (
    <SpinStage
      repeat={Math.ceil(24 / Math.max(1, props.images.length))}
      vertical
      dragWidth={64}
      className={cn("h-96", className)}
      imageClassName={cn("h-34 w-44", imageClassName)}
      pose={(offset) => {
        const angle = offset * 47
        const facing = Math.cos((angle * Math.PI) / 180)
        return { transform: `translateY(${offset * 27}px) translateZ(-258px) rotateY(${angle}deg) translateZ(258px)`, opacity: Math.min(1, 11.5 - Math.abs(offset)), fade: (1 - facing) * 0.36, zIndex: Math.round(facing * 100) + 100 }
      }}
      {...props}
    />
  )
}
