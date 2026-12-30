import { product } from "@/lib/saas/config"
import { cn } from "@/lib/utils"

/** Replace the drawing with your own logo. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="9" className="fill-foreground" />
      <path d="M7.500 20.500C11 13.500 21 13.500 24.500 20.500" fill="none" strokeWidth="2.600" strokeLinecap="round" className="stroke-background" />
      <circle cx="16" cy="11.200" r="3.700" className="fill-background" />
    </svg>
  )
}

export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 text-base font-semibold tracking-[-0.03em]", className)}>
      <BrandMark />
      {product.name}
    </span>
  )
}
