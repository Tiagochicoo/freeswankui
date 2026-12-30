import { SpinStage, type SpinStageProps } from "@/components/swank/spin-stage"
import { cn } from "@/lib/utils"

/** A big wheel of pictures of which you see the top. Drag it, throw it or use the arrow keys. */
export function ArcGallery({ className, imageClassName, ...props }: SpinStageProps) {
  return (
    <SpinStage
      repeat={props.images.length < 12 ? 2 : 1}
      className={cn("h-88", className)}
      imageClassName={cn("h-48 w-36 [transform-origin:50%_1000px]", imageClassName)}
      pose={(offset) => ({ transform: `translateY(-24px) rotate(${offset * 9.5}deg)`, opacity: 5.6 - Math.abs(offset) })}
      {...props}
    />
  )
}
