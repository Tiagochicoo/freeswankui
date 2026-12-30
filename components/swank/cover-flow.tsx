import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** A row of covers that turn to the side as they leave the middle. Drag it, throw it or use the arrow keys. */
export function CoverFlow({ className, imageClassName, ...props }: SpinStageProps) {
  return (
    <SpinStage
      snap
      drift={0}
      dragWidth={120}
      className={className}
      imageClassName={cn("size-52", imageClassName)}
      pose={(offset) => {
        const side = Math.max(-1, Math.min(1, offset))
        return { transform: `translateX(${side * 130 + (offset - side) * 62}px) translateZ(${-Math.abs(side) * 170}px) rotateY(${-side * 58}deg)`, opacity: 4.4 - Math.abs(offset) }
      }}
      {...props}
    />
  )
}
