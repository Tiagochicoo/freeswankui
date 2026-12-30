import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** Round pictures circling a point on a tilted plane. Drag it, throw it or use the arrow keys. */
export function OrbitGallery({ className, imageClassName, ...props }: SpinStageProps) {
  return (
    <SpinStage
      repeat={props.images.length < 9 ? 2 : 1}
      drift={0.5}
      dragWidth={90}
      className={className}
      imageClassName={cn("size-24 rounded-full shadow-lg", imageClassName)}
      pose={(offset, count, { width, height }) => {
        const angle = (offset / count) * Math.PI * 2
        const near = (Math.cos(angle) + 1) / 2
        const x = Math.sin(angle) * Math.min(width * 0.42, 320)
        const y = Math.cos(angle) * height * 0.24 - Math.sin(angle) * height * 0.12
        return { transform: `translate(${x}px, ${y}px) scale(${0.45 + near * 0.75})`, opacity: 0.35 + near * 0.65, zIndex: Math.round(near * 100) }
      }}
      {...props}
    />
  )
}
