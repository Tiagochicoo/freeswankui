import { SwankButton } from "@/components/swank/button"
import { Spinner } from "@/components/swank/spinner"

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-5 text-[13px]">
      <div className="flex items-center gap-5">
        <Spinner label="Loading" className="size-3.5" />
        <Spinner className="size-5" />
        <Spinner className="size-8 text-blue-600 dark:text-blue-400" />
      </div>
      <SwankButton variant="primary" disabled>
        <Spinner />
        Saving
      </SwankButton>
      <span className="flex items-center gap-2 text-muted-foreground">
        <Spinner />
        Syncing 12 files
      </span>
    </div>
  )
}
