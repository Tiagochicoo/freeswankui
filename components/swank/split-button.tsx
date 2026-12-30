import { ChevronDown } from "lucide-react"

import { SwankButton, type SwankButtonProps } from "@/components/swank/button"
import { DropdownMenu, type MenuItem } from "@/components/swank/dropdown-menu"
import { cn } from "@/lib/utils"

export type SplitButtonProps = SwankButtonProps & {
  /** The other actions. */
  items: MenuItem[]
  /** Names the menu for screen readers. */
  menuLabel?: string
}

export function SplitButton({
  items,
  menuLabel = "More options",
  variant,
  size,
  loading,
  disabled,
  className,
  children,
  ...props
}: SplitButtonProps) {
  return (
    <div role="group" className={cn("inline-flex items-center", className)}>
      <SwankButton variant={variant} size={size} loading={loading} disabled={disabled} className="rounded-r-none focus-visible:z-10" {...props}>
        {children}
      </SwankButton>
      <DropdownMenu
        label={menuLabel}
        items={items}
        placement="bottom-end"
        trigger={<ChevronDown />}
        triggerProps={{
          variant,
          size,
          disabled: disabled || loading,
          "aria-label": menuLabel,
          className: cn("-ml-px rounded-l-none px-2", variant === "primary" && "ml-px"),
        }}
      />
    </div>
  )
}
