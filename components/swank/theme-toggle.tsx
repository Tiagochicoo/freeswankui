"use client"

import { Moon, Sun } from "lucide-react"

import { SwankButton } from "@/components/swank/button"

/** Flips the `dark` class on <html>. Swap the handler if your app uses next-themes. */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }
  return (
    <SwankButton variant="ghost" size="icon-sm" aria-label="Toggle light and dark theme" onClick={toggle} className={className}>
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </SwankButton>
  )
}
