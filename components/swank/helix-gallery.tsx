import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** Pictures climbing a slow spiral. Drag it, throw it or use the arrow keys. */
export function HelixGallery({ className, imageClassName, ...props }: SpinStageProps) {
  return (
    <SpinStage
      repeat={Math.ceil(26 / Math.max(1, props.images.length))}
      vertical
      dragWidth={64}
      className={cn("h-96", className)}
      imageClassName={cn("h-23 w-30 sm:h-34 sm:w-44", imageClassName)}
      pose={(offset, _, { width }) => {
        const radius = Math.min(258, width * 0.46)
        const climb = width < 480 ? 20 : 27
        const angle = offset * 47
        const facing = Math.cos((angle * Math.PI) / 180)
        return { transform: `translateY(${offset * climb}px) translateZ(${-radius}px) rotateY(${angle}deg) translateZ(${radius}px)`, opacity: Math.min(1, 12.5 - Math.abs(offset)), fade: (1 - facing) * 0.36, zIndex: Math.round(facing * 100) + 100 }
      }}
      {...props}
    />
  )
}
