import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** A row of covers that turn to the side as they leave the middle. Drag it, throw it or use the arrow keys. */
export function CoverFlow({ className, imageClassName, ...props }: SpinStageProps) {
  return (
    <SpinStage
      snap
      drift={0}
      dragWidth={120}
      reflect
      className={cn("h-88", className)}
      imageClassName={cn("size-56", imageClassName)}
      pose={(offset) => {
        const side = Math.max(-1, Math.min(1, offset))
        return { transform: `translateY(-36px) translateX(${side * 140 + (offset - side) * 62}px) translateZ(${-Math.abs(side) * 170}px) rotateY(${-side * 58}deg)`, opacity: 4.6 - Math.abs(offset), fade: Math.min(0.55, Math.abs(offset) * 0.12) }
      }}
      {...props}
    />
  )
}
