"use client"

import * as React from "react"
import { ArrowLeft, Check, Circle, CircleCheck } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { OtpInput } from "@/components/swank/otp-input"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export function JoinForm({
  brand,
  title,
  onJoin,
  onCode,
  onResend,
  signInHref,
  className,
}: {
  brand: React.ReactNode
  title: string
  onJoin: (details: { name: string; email: string; password: string }) => Promise<void>
  /** Resolve to true when the code is right. */ onCode: (code: string) => Promise<boolean>
  onResend?: () => void
  signInHref?: string
  className?: string
}) {
  const [form, setForm] = React.useState({ name: "", email: "", password: "" })
  const [agreed, setAgreed] = React.useState(false)
  const [tried, setTried] = React.useState(false)
  const [step, setStep] = React.useState<"details" | "code" | "done">("details")
  const [busy, setBusy] = React.useState(false)
  const [code, setCode] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "error" | "verified">("idle")
  const checks = [
    ["12 characters or more", form.password.length >= 12],
    ["A number or a symbol", /[^a-z]/i.test(form.password)],
    ["Not your name", !!form.password && !(form.name.trim() && form.password.toLowerCase().includes(form.name.trim().split(" ")[0].toLowerCase()))],
  ] as const
  const score = checks.filter(([, good]) => good).length
  const mail = /^\S+@\S+\.\S+$/.test(form.email)
  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setTried(true)
    if (!form.name.trim() || !mail || score < 3 || !agreed) return
    setBusy(true)
    await onJoin(form)
    setBusy(false)
    setStep("code")
  }
  const verify = async (value: string) => {
    const right = await onCode(value)
    setStatus(right ? "verified" : "error")
    if (right) setTimeout(() => setStep("done"), 500)
  }
  return (
    <section className={cn("flex w-full items-center justify-center bg-muted/40 px-4 py-14 text-sm", className)}>
      <div className="w-full max-w-md rounded-4xl bg-card p-6 shadow-xl ring-1 shadow-black/5 ring-border/70 sm:p-9">
        <div className="flex items-center gap-2 font-semibold">{brand}</div>
        {step === "details" ? (
          <form noValidate onSubmit={submit}>
            <h2 className="mt-7 text-2xl font-semibold tracking-[-0.03em]">{title}</h2>
            <div className="mt-6 space-y-4">
              <TextField
                label="Your name"
                autoComplete="name"
                value={form.name}
                error={tried && !form.name.trim() ? "What should we call you?" : undefined}
                onValueChange={(name) => setForm({ ...form, name })}
              />
              <TextField
                label="Email"
                type="email"
                autoComplete="email"
                value={form.email}
                error={tried && !mail ? "Enter an email address we can reach" : undefined}
                onValueChange={(email) => setForm({ ...form, email })}
              />
              <div>
                <TextField
                  label="Password"
                  type="password"
                  autoComplete="new-password"
                  value={form.password}
                  onValueChange={(password) => setForm({ ...form, password })}
                />
                <div role="img" aria-label={`${score} of 3 password rules met`} className="mt-3 grid grid-cols-3 gap-1.5">
                  {checks.map(([rule], i) => (
                    <span
                      key={rule}
                      className={cn(
                        "h-1 rounded-full transition-colors duration-300",
                        form.password && i < score ? ["bg-red-500", "bg-amber-500", "bg-emerald-600"][score - 1] : "bg-foreground/10"
                      )}
                    />
                  ))}
                </div>
                <ul className="mt-3 space-y-1.5 text-[13px]">
                  {checks.map(([rule, good]) => (
                    <li
                      key={rule}
                      className={cn(
                        "flex items-center gap-2 transition-colors",
                        good ? "text-foreground" : tried ? "text-red-700 dark:text-red-400" : "text-muted-foreground"
                      )}
                    >
                      {good ? (
                        <CircleCheck aria-label="Met" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle aria-label="Not met" className="size-3.5" />
                      )}
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
              <Checkbox
                label="I agree to the terms"
                checked={agreed}
                error={tried && !agreed ? "We need this to go on" : undefined}
                onCheckedChange={setAgreed}
              />
            </div>
            <SwankButton type="submit" variant="primary" size="lg" loading={busy} className="mt-6 h-11 w-full">
              Create account
            </SwankButton>
            {signInHref && (
              <p className="mt-5 text-center text-[13px] text-muted-foreground">
                Been here before?{" "}
                <a
                  href={signInHref}
                  className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Sign in
                </a>
              </p>
            )}
          </form>
        ) : step === "code" ? (
          <div className="transition-[opacity,translate] duration-400 starting:translate-x-4 starting:opacity-0">
            <h2 className="mt-7 text-2xl font-semibold tracking-[-0.03em]">Type the code</h2>
            <p className="mt-2 mb-6 leading-6 text-muted-foreground">Six digits are on their way to {form.email}.</p>
            <OtpInput
              label="Code"
              autoFocus
              value={code}
              status={status}
              onValueChange={(value) => {
                setCode(value)
                setStatus("idle")
              }}
              onComplete={verify}
            />
            {status === "error" && (
              <p role="alert" className="mt-3 text-[13px] text-red-700 dark:text-red-400">
                That code does not match. Check the last mail.
              </p>
            )}
            <div className="mt-7 flex justify-between">
              <SwankButton variant="ghost" onClick={() => setStep("details")}>
                <ArrowLeft />
                Back
              </SwankButton>
              {onResend && (
                <SwankButton variant="ghost" onClick={onResend}>
                  Send it again
                </SwankButton>
              )}
            </div>
          </div>
        ) : (
          <div role="status" className="py-6 text-center transition-[opacity,scale] duration-400 starting:scale-96 starting:opacity-0">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Check aria-hidden className="size-7" />
            </span>
            <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">Welcome, {form.name.split(" ")[0]}</h2>
            <p className="mt-2 text-muted-foreground">Your account is ready.</p>
          </div>
        )}
      </div>
    </section>
  )
}
