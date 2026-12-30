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
      imageClassName={cn("h-28 w-36", imageClassName)}
      pose={(offset) => {
        const angle = offset * 48
        const facing = Math.cos((angle * Math.PI) / 180)
        return { transform: `translateY(${offset * 44}px) translateZ(-190px) rotateY(${angle}deg) translateZ(190px)`, opacity: (0.3 + ((facing + 1) / 2) * 0.7) * Math.min(1, 5.5 - Math.abs(offset)), zIndex: Math.round(facing * 100) + 100 }
      }}
      {...props}
    />
  )
}
