import * as React from "react"

import { ShaderCanvas } from "@/components/swank/shader-canvas"
import { cn } from "@/lib/utils"

export type ImageEffectProps = Omit<React.ComponentProps<"div">, "children"> & { src: string; alt: string }

/** Draws a picture through a shader. The plain image stays underneath, so nothing is lost without WebGL. */
export function ImageEffect({
  src,
  alt,
  next,
  fragment,
  uniforms,
  speed,
  colors,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { src: string; alt: string; next?: string; fragment: string; uniforms?: Record<string, number>; speed?: number; colors?: [string, string, string] }) {
  return (
    <div className={cn("relative overflow-hidden", className)} {...props}>
      <img src={src} alt={alt} draggable={false} className="absolute inset-0 size-full object-cover" />
      <ShaderCanvas fragment={fragment} images={next ? [src, next] : [src]} uniforms={uniforms} speed={speed} colors={colors} />
      {children}
    </div>
  )
}
