import * as React from "react"

import { cn } from "@/lib/utils"

export type SectionHeadingProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Small line above the title. */
  label?: string
  title: React.ReactNode
  align?: "center" | "left"
  as?: "h1" | "h2" | "h3"
  /** Large for an h1 and medium for the rest, unless you choose. */
  size?: "sm" | "md" | "lg"
  /** A link or a button. Across from the title at the side, under the text in the middle. */
  action?: React.ReactNode
}

const sizes = {
  lg: "text-4xl leading-[1.06] sm:text-5xl md:text-6xl",
  md: "text-3xl leading-[1.12] sm:text-4xl",
  sm: "text-xl leading-[1.2] tracking-[-0.025em] sm:text-2xl",
}

export function SectionHeading({ label, title, align = "center", as: Tag = "h2", size = Tag === "h1" ? "lg" : "md", action, className, children, ...props }: SectionHeadingProps) {
  const center = align === "center"
  const text = (
    <>
      {label && <p className={cn("text-sm font-medium text-brand-600 dark:text-brand-400", size === "sm" ? "mb-2" : "mb-3")}>{label}</p>}
      <Tag className={cn("font-semibold tracking-[-0.035em] text-balance", sizes[size])}>{title}</Tag>
      {children && (
        <div className={cn("text-pretty text-muted-foreground", { lg: "mt-5 text-base leading-7 sm:text-lg sm:leading-8", md: "mt-4 text-base leading-7", sm: "mt-2 text-sm leading-6" }[size])}>
          {children}
        </div>
      )}
    </>
  )
  if (action && !center)
    return (
      <div {...props} className={cn("flex w-full flex-wrap items-end justify-between gap-x-10 gap-y-5", className)}>
        <div className="max-w-2xl min-w-0">{text}</div>
        <div className="shrink-0">{action}</div>
      </div>
    )
  return (
    <div {...props} className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {text}
      {action && <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{action}</div>}
    </div>
  )
}
