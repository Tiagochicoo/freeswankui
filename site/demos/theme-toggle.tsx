import { ThemeToggle } from "@/components/swank/theme-toggle"

export default function Demo() {
  return (
    <div className="w-full max-w-xs divide-y divide-border/70 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="flex h-14 items-center justify-between px-4">
        <span className="font-medium">Appearance</span>
        <ThemeToggle appearance="switch" />
      </div>
      <div className="flex h-14 items-center justify-between px-4">
        <span className="text-muted-foreground">Only an icon, for a toolbar</span>
        <ThemeToggle />
      </div>
    </div>
  )
}
