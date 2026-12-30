"use client"

import * as React from "react"
import { ArrowLeft, Check, Copy, Download } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { Collapse } from "@/components/swank/collapse"
import { OtpInput } from "@/components/swank/otp-input"
import { QrCode } from "@/components/swank/qr-code"
import { cn } from "@/lib/utils"

export type TwoFactorSetupProps = {
  /** The otpauth:// address from your server. It holds the secret, so make it there and send it once. */
  uri: string
  /** The same secret as text, for people who can't scan. */
  secret: string
  /** Codes that work once each when the phone is lost. */
  backupCodes: string[]
  /** Checks the six digits on your server. */
  onVerify: (code: string) => Promise<boolean>
  onDone: () => void
  className?: string
}

const stages = ["Scan", "Confirm", "Backup"]

export function TwoFactorSetup({ uri, secret, backupCodes, onVerify, onDone, className }: TwoFactorSetupProps) {
  const [stage, setStage] = React.useState(0)
  const [byHand, setByHand] = React.useState(false)
  const [code, setCode] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "error" | "verified">("idle")
  const [busy, setBusy] = React.useState(false)
  const [copied, setCopied] = React.useState("")
  const [kept, setKept] = React.useState(false)
  const heading = React.useRef<HTMLHeadingElement>(null)
  const go = (to: number) => {
    setStage(to)
    requestAnimationFrame(() => to !== 1 && heading.current?.focus())
  }
  const copy = async (text: string, what: string) => {
    await navigator.clipboard.writeText(text).catch(() => {})
    setCopied(what)
    setTimeout(() => setCopied(""), 1600)
  }
  const check = async (digits: string) => {
    setBusy(true)
    const good = await onVerify(digits).catch(() => false)
    setBusy(false)
    setStatus(good ? "verified" : "error")
    if (good) setTimeout(() => go(2), 700)
  }
  const save = () => {
    const link = document.createElement("a")
    link.href = URL.createObjectURL(new Blob([backupCodes.join("\n")], { type: "text/plain" }))
    link.download = "backup-codes.txt"
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  const titles = ["Scan this with your phone", "Type the six digits", "Keep these codes safe"]
  return (
    <section
      aria-label="Two-factor setup"
      className={cn(
        "mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-card text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.05),0_20px_48px_-24px_rgb(0_0_0/0.2)] ring-1 ring-border/70",
        className
      )}
    >
      <ol className="flex gap-1.5 px-6 pt-6">
        {stages.map((name, i) => (
          <li
            key={name}
            aria-current={i === stage ? "step" : undefined}
            className={cn("flex-1 text-xs", i === stage ? "font-medium" : "text-muted-foreground")}
          >
            <span aria-hidden className="mb-2 block h-1 overflow-hidden rounded-full bg-foreground/9">
              <span
                className={cn(
                  "block h-full origin-left rounded-full bg-foreground transition-[scale] duration-500 ease-out motion-reduce:transition-none",
                  i <= stage ? "scale-x-100" : "scale-x-0"
                )}
              />
            </span>
            {name}
          </li>
        ))}
      </ol>
      <div
        key={stage}
        className="px-6 pt-6 pb-6 transition-[opacity,translate] duration-350 starting:translate-x-3 starting:opacity-0 motion-reduce:transition-none"
      >
        <h2 ref={heading} tabIndex={-1} className="text-lg font-semibold tracking-[-0.02em] outline-none">
          {titles[stage]}
        </h2>
        {stage === 0 && (
          <>
            <p className="mt-1 text-pretty text-muted-foreground">
              Open the app you use for sign-in codes, choose to add an account, and point the camera here.
            </p>
            <div className="mt-5 flex justify-center">
              <QrCode value={uri} label="Code to add this account to your app" size={188} />
            </div>
            <div className="mt-4 text-center">
              <button
                type="button"
                aria-expanded={byHand}
                onClick={() => setByHand(!byHand)}
                className="cursor-pointer rounded-sm text-muted-foreground underline decoration-foreground/25 underline-offset-3 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                I can't scan it
              </button>
              <Collapse open={byHand}>
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-muted/60 py-1.5 pr-1.5 pl-3">
                  <code className="min-w-0 flex-1 text-left font-mono text-xs leading-5 break-all">{secret.replace(/(.{4})(?=.)/g, "$1 ")}</code>
                  <SwankButton size="sm" onClick={() => copy(secret, "key")}>
                    {copied === "key" ? <Check /> : <Copy />}
                    {copied === "key" ? "Copied" : "Copy"}
                  </SwankButton>
                </div>
              </Collapse>
            </div>
            <SwankButton variant="primary" size="lg" className="mt-6 w-full" onClick={() => go(1)}>
              I added it
            </SwankButton>
          </>
        )}
        {stage === 1 && (
          <>
            <p className="mt-1 text-pretty text-muted-foreground">Your app shows a new code every 30 seconds. Any code it shows now will do.</p>
            <div className="mt-6 flex justify-center">
              <OtpInput
                label="Six-digit code"
                autoFocus
                value={code}
                status={status}
                disabled={busy || status === "verified"}
                onValueChange={(next) => {
                  setCode(next)
                  setStatus("idle")
                }}
                onComplete={check}
              />
            </div>
            <p
              role="status"
              className={cn("mt-3 h-5 text-center text-xs", status === "error" ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}
            >
              {busy
                ? "Checking..."
                : status === "error"
                  ? "That code did not match. Try the one showing now."
                  : status === "verified"
                    ? "It works"
                    : ""}
            </p>
            <SwankButton variant="ghost" className="mt-3 -ml-2" disabled={busy} onClick={() => go(0)}>
              <ArrowLeft /> Back to the code
            </SwankButton>
          </>
        )}
        {stage === 2 && (
          <>
            <p className="mt-1 text-pretty text-muted-foreground">
              If you lose your phone, each of these lets you in once. We can't show them again.
            </p>
            <ul
              aria-label="Backup codes"
              className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 rounded-xl bg-muted/60 px-5 py-4 text-center font-mono tracking-wide tabular-nums"
            >
              {backupCodes.map((one) => (
                <li key={one}>{one}</li>
              ))}
            </ul>
            <div className="mt-3 flex gap-2">
              <SwankButton className="flex-1" onClick={() => copy(backupCodes.join("\n"), "codes")}>
                {copied === "codes" ? <Check /> : <Copy />}
                {copied === "codes" ? "Copied" : "Copy"}
              </SwankButton>
              <SwankButton className="flex-1" onClick={save}>
                <Download /> Save as a file
              </SwankButton>
            </div>
            <Checkbox className="mt-5" label="I put them somewhere safe" checked={kept} onCheckedChange={setKept} />
            <SwankButton variant="primary" size="lg" className="mt-4 w-full" disabled={!kept} onClick={onDone}>
              Finish
            </SwankButton>
          </>
        )}
      </div>
    </section>
  )
}
