import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** Pictures on the inside or outside of a turning ring, or round ones circling on a flat orbit. Drag it, throw it or use the arrow keys. */
export function RingGallery({ inside = false, flat = false, className, imageClassName, ...props }: SpinStageProps & { inside?: boolean; flat?: boolean }) {
  if (flat) return (
    <SpinStage
      repeat={props.images.length < 9 ? 2 : 1}
      drift={0.5}
      dragWidth={90}
      className={className}
      imageClassName={cn("size-20 rounded-full sm:size-28", imageClassName)}
      pose={(offset, count, { width, height }) => {
        const angle = (offset / count) * Math.PI * 2
        const near = (Math.cos(angle) + 1) / 2
        const x = Math.sin(angle) * Math.min(width * 0.42, 320)
        const y = Math.cos(angle) * height * 0.24 - Math.sin(angle) * height * 0.12
        return { transform: `translate(${x}px, ${y}px) scale(${0.42 + near * 0.72})`, fade: (1 - near) * 0.6, zIndex: Math.round(near * 100) }
      }}
      {...props}
    />
  )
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
