import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** Pictures on the inside or outside of a turning ring. Drag it, throw it or use the arrow keys. */
export function RingGallery({ inside = false, className, imageClassName, ...props }: SpinStageProps & { inside?: boolean }) {
  return (
    <SpinStage
      repeat={props.images.length < 9 ? 2 : 1}
      className={cn("h-88", className)}
      reflect={!inside}
      imageClassName={cn("h-52 w-40 [backface-visibility:visible]", imageClassName)}
      pose={(offset, count) => {
        const angle = (offset / count) * 360
        const radius = (count * 168) / (Math.PI * 2)
        const facing = Math.cos((angle * Math.PI) / 180)
        return inside
          ? { transform: `translateZ(${radius * 0.75}px) rotateY(${-angle}deg) translateZ(${-radius}px)`, opacity: facing > 0.1 ? 1 : 0, zIndex: Math.round(facing * 100) }
          : { transform: `translateY(-84px) translateZ(${-radius}px) rotateX(-6deg) rotateY(${angle}deg) translateZ(${radius}px)`, fade: (1 - facing) * 0.4, zIndex: Math.round(facing * 100) + 100 }
      }}
      {...props}
    />
  )
}
