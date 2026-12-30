import { SwankButton, type SwankButtonProps } from "@/components/swank/button"
import { Tooltip } from "@/components/swank/tooltip"
import { cn } from "@/lib/utils"

export type IconButtonProps = Omit<SwankButtonProps, "size" | "aria-label"> & {
  /** The name for screen readers and the tooltip. */
  label: string
  keys?: string
  /** Set for a toggle. */
  pressed?: boolean
  small?: boolean
}

export function IconButton({ label, keys, pressed, small, variant = "ghost", className, ...props }: IconButtonProps) {
  return (
    <Tooltip label={label} keys={keys}>
      <SwankButton
        variant={variant}
        size={small ? "icon-sm" : "icon"}
        aria-label={label}
        aria-pressed={pressed}
        className={cn(pressed && variant === "ghost" && "bg-foreground/8 text-foreground dark:bg-white/12", className)}
        {...props}
      />
    </Tooltip>
  )
}
