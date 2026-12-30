import * as React from "react"
import { MailCheck } from "lucide-react"

import { OtpInput } from "@/components/swank/otp-input"

export default function Demo() {
  const [value, setValue] = React.useState("48")
  const [status, setStatus] = React.useState<"idle" | "error" | "verified">("idle")
  return (
    <div className="flex w-full max-w-sm flex-col items-center rounded-2xl bg-card px-6 py-8 text-center text-[13px] shadow-xs ring-1 ring-border/70">
      <span aria-hidden className="mb-4 flex size-10 items-center justify-center rounded-xl bg-background shadow-sm ring-1 ring-foreground/10 dark:bg-input/40">
        <MailCheck className="size-4.5" />
      </span>
      <p className="text-[15px] font-semibold tracking-[-0.01em]">Check your email</p>
      <p className="mt-1 mb-6 text-muted-foreground">We sent a code to mina@paperkite.example</p>
      <OtpInput
        label="Verification code"
        value={value}
        status={status}
        onValueChange={(next) => {
          setValue(next)
          setStatus("idle")
        }}
        onComplete={(code) => setStatus(code === "482913" ? "verified" : "error")}
      />
      <p role="status" className={status === "error" ? "mt-5 text-red-700 dark:text-red-400" : "mt-5 text-muted-foreground"}>
        {status === "error" ? "That code is not right. Try again." : "Demo code: 482 913"}
      </p>
    </div>
  )
}
