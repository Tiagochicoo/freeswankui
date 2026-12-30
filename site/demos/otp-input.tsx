import * as React from "react"

import { OtpInput } from "@/components/swank/otp-input"

export default function Demo() {
  const [value, setValue] = React.useState("48")
  const [status, setStatus] = React.useState<"idle" | "error" | "verified">("idle")
  return (
    <div className="flex flex-col items-center gap-3 text-center text-[13px]">
      <p className="font-semibold">Check your email</p>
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
      <p className="text-muted-foreground">{status === "error" ? "That code is not right. Try again." : "Demo code: 482 913"}</p>
    </div>
  )
}
