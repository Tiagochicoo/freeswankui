"use client"

import { Moon, Sun } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type ThemeToggleProps = {
  /** "button" shows one icon, "switch" shows both with the current one raised. */
  appearance?: "button" | "switch"
  className?: string
}

/** Flips the `dark` class on <html>. Swap the handler if your app uses next-themes. */
export function ThemeToggle({ appearance = "button", className }: ThemeToggleProps) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }
  if (appearance === "switch") {
    return (
      <button
        type="button"
        aria-label="Toggle light and dark theme"
        onClick={toggle}
        className={cn("relative inline-flex h-8 shrink-0 items-center rounded-full bg-muted p-0.5 text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5", className)}
      >
        <span aria-hidden className="absolute top-0.5 left-0.5 size-7 rounded-full bg-background shadow-xs ring-1 ring-border/70 transition-[translate] duration-200 ease-out motion-reduce:transition-none dark:translate-x-7 dark:bg-input" />
        <span className="relative flex size-7 items-center justify-center text-foreground dark:text-muted-foreground"><Sun aria-hidden /></span>
        <span className="relative flex size-7 items-center justify-center dark:text-foreground"><Moon aria-hidden /></span>
      </button>
    )
  }
  return (
    <SwankButton variant="ghost" size="icon-sm" aria-label="Toggle light and dark theme" onClick={toggle} className={className}>
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </SwankButton>
  )
}
