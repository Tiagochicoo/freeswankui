import { SwankButton } from "@/components/swank/button"
import { Spinner } from "@/components/swank/spinner"

export default function Demo() {
  return (
    <div className="w-full max-w-sm divide-y divide-border/70 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="flex h-24 items-center justify-center gap-8">
        <Spinner label="Loading" className="size-3.5" />
        <Spinner className="size-5" />
        <Spinner className="size-7 text-brand-600 dark:text-brand-400" />
        <Spinner className="size-10 text-muted-foreground" strokeWidth={1.25} />
      </div>
      <div className="flex h-13 items-center justify-between px-4">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Spinner />
          Syncing 12 files
        </span>
        <SwankButton variant="primary" loading>
          Saving
        </SwankButton>
      </div>
    </div>
  )
}
