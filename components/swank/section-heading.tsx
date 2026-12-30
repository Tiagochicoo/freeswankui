import * as React from "react"


import { cn } from "@/lib/utils"

export function SectionHeading({
  label,
  title,
  align = "center",
  as: Tag = "h2",
  className,
  children,
}: {
  /** Small line above the title. */ label?: string
  title: React.ReactNode
  align?: "center" | "left"
  as?: "h1" | "h2" | "h3"
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {label && <p className="mb-3 text-sm font-medium text-blue-600 dark:text-blue-400">{label}</p>}
      <Tag
        className={cn(
          "font-semibold tracking-[-0.035em] text-balance",
          Tag === "h1" ? "text-4xl leading-[1.06] sm:text-5xl md:text-6xl" : "text-3xl leading-[1.12] sm:text-4xl"
        )}
      >
        {title}
      </Tag>
      {children && (
        <div className={cn("mt-4 text-pretty text-muted-foreground", Tag === "h1" ? "text-base leading-7 sm:text-lg" : "text-base leading-7")}>
          {children}
        </div>
      )}
    </div>
  )
}
