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
        className={cn("relative inline-flex h-8 pointer-coarse:after:absolute pointer-coarse:after:-inset-1 shrink-0 items-center cursor-pointer rounded-full bg-foreground/[0.055] p-0.5 text-muted-foreground inset-shadow-[0_1px_2px_rgb(0_0_0/0.05)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring dark:bg-white/8 dark:inset-shadow-[0_1px_2px_rgb(0_0_0/0.3)] [&_svg]:size-3.5", className)}
      >
        <span aria-hidden className="absolute top-0.5 left-0.5 size-7 rounded-full bg-background shadow-[0_1px_1px_rgb(0_0_0/0.05),0_2px_4px_rgb(0_0_0/0.1)] ring-1 ring-foreground/7 transition-[translate] duration-300 ease-[cubic-bezier(0.25,1.2,0.5,1)] motion-reduce:transition-none dark:translate-x-7 dark:bg-white/18" />
        <span className="relative flex size-7 items-center justify-center text-foreground dark:text-muted-foreground"><Sun aria-hidden /></span>
        <span className="relative flex size-7 items-center justify-center dark:text-foreground"><Moon aria-hidden /></span>
      </button>
    )
  }
  return (
    <SwankButton variant="ghost" size="icon-sm" aria-label="Toggle light and dark theme" onClick={toggle} className={className}>
      <Moon className="absolute transition-[rotate,scale,opacity] duration-300 ease-out motion-reduce:transition-none dark:scale-50 dark:rotate-90 dark:opacity-0" />
      <Sun className="absolute scale-50 -rotate-90 opacity-0 transition-[rotate,scale,opacity] duration-300 ease-out motion-reduce:transition-none dark:scale-100 dark:rotate-0 dark:opacity-100" />
    </SwankButton>
  )
}
