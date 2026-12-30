import { SwankButton } from "@/components/swank/button"
import { Separator } from "@/components/swank/separator"

export default function Demo() {
  return (
    <div className="w-full max-w-60 space-y-4 text-center text-[13px]">
      <SwankButton className="w-full">Continue with email</SwankButton>
      <Separator>or</Separator>
      <SwankButton className="w-full">Use a passkey</SwankButton>
      <div className="flex h-4 justify-center gap-3 text-muted-foreground">
        Terms
        <Separator orientation="vertical" />
        Privacy
        <Separator orientation="vertical" />
        Help
      </div>
    </div>
  )
}
