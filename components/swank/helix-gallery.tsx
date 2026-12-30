import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** Pictures climbing a slow spiral. Drag it, throw it or use the arrow keys. */
export function HelixGallery({ className, imageClassName, ...props }: SpinStageProps) {
  return (
    <SpinStage
      repeat={props.images.length < 14 ? 2 : 1}
      vertical
      dragWidth={90}
      className={cn("h-96", className)}
      imageClassName={cn("h-34 w-44", imageClassName)}
      pose={(offset) => {
        const angle = offset * 48
        const facing = Math.cos((angle * Math.PI) / 180)
        return { transform: `translateY(${offset * 46}px) translateZ(-270px) rotateY(${angle}deg) translateZ(270px)`, opacity: Math.min(1, 5.5 - Math.abs(offset)), fade: (1 - facing) * 0.32, zIndex: Math.round(facing * 100) + 100 }
      }}
      {...props}
    />
  )
}
