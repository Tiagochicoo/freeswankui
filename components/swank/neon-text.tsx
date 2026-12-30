import * as React from "react"

import { Letters, useSeen } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const keyframes = "@keyframes swank-neon { 0%, 8%, 22%, 41% { opacity: 0.12; text-shadow: none } 5%, 18%, 30%, 55%, 100% { opacity: 1 } }"

/** Glass tube lettering that buzzes, blinks and then stays lit. */
export function NeonText({ text, color = "#d946ef", className, style, ...props }: Omit<React.ComponentProps<"span">, "children"> & { text: string; color?: string }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  return (
    <span
      ref={ref}
      className={cn("inline-block text-[color-mix(in_oklab,var(--swank-neon),black_14%)] dark:text-[color-mix(in_oklab,var(--swank-neon),white_84%)]", className)}
      style={{ "--swank-neon": color, ...style } as React.CSSProperties}
      {...props}
    >
      <style href="swank-neon" precedence="default">{keyframes}</style>
      <Letters text={text}>
        {(letter, index) => (
          <span
            key={index}
            className={cn("inline-block [text-shadow:0_0_0.5em_color-mix(in_oklab,var(--swank-neon)_45%,transparent)] dark:[text-shadow:0_0_0.02em_var(--swank-neon),0_0_0.06em_var(--swank-neon),0_0_0.16em_var(--swank-neon),0_0_0.45em_color-mix(in_oklab,var(--swank-neon)_70%,transparent),0_0_1.1em_color-mix(in_oklab,var(--swank-neon)_45%,transparent),0.03em_0.09em_0.05em_rgb(0_0_0/0.5)]", seen ? "motion-safe:animate-[swank-neon_1.4s_linear_both]" : "motion-safe:opacity-10")}
            style={{ animationDelay: `${((index * 37) % 11) * 95}ms` }}
          >
            {letter}
          </span>
        )}
      </Letters>
    </span>
  )
}
