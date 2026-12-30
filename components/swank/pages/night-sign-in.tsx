"use client"

import * as React from "react"
import { ArrowRight, Check, KeyRound, TrainFront } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { OtpInput } from "@/components/swank/otp-input"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Mode = "in" | "up" | "code" | "forgot" | "done"

const hills = [
  { d: "M0 250 C90 170 170 210 250 190 S420 120 520 185 S690 150 800 205 V420 H0Z", fill: "#27335f" },
  { d: "M0 300 C120 230 210 290 330 255 S560 215 640 265 S760 250 800 262 V420 H0Z", fill: "#1c264b" },
  { d: "M0 372 C140 330 260 352 400 340 S660 330 800 350 V420 H0Z", fill: "#111833" },
]
const stars = Array.from({ length: 54 }, (_, i) => ({ x: (i * 137.5) % 800, y: ((i * 61.8) % 440) - 300, r: 0.5 + ((i * 7) % 10) / 9 })).filter(
  // Leaves the sky behind the quote empty.
  (star) => star.x > 440 || star.y > -80
)

/** The picture beside the form. The train slows to a stop for people who prefer less motion. */
function NightTrain() {
  const id = React.useId()
  return (
    <svg aria-hidden viewBox="100 -440 600 860" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1230" />
          <stop offset=".55" stopColor="#3b3f7d" />
          <stop offset=".8" stopColor="#b56a86" />
          <stop offset="1" stopColor="#f0a779" />
        </linearGradient>
        <linearGradient id={`${id}beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <style>{`@keyframes night-ride{from{transform:translateX(-420px)}to{transform:translateX(880px)}}@keyframes night-twinkle{50%{opacity:.25}}.night-train{animation:night-ride 26s linear infinite}.night-star{animation:night-twinkle 4s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.night-train{animation:none;transform:translateX(230px)}.night-star{animation:none}}`}</style>
      <rect y="-440" width="800" height="860" fill={`url(#${id}sky)`} />
      {stars.map((star, i) => (
        <circle
          key={i}
          className="night-star"
          style={{ animationDelay: `${(i % 9) * -0.5}s` }}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill="#fff"
          opacity=".85"
        />
      ))}
      <circle cx="560" cy="-150" r="46" fill="#fdf1d3" />
      <g fill="#e9d6ae" opacity=".7">
        <circle cx="546" cy="-164" r="9" />
        <circle cx="576" cy="-140" r="13" />
        <circle cx="552" cy="-128" r="6" />
      </g>
      <path {...hills[0]} />
      <path {...hills[1]} />
      <g fill="#0d1430">
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${i * 80} 330h80v90h-8v-30a32 32 0 0 0-64 0v30h-8z`} />
        ))}
      </g>
      <rect y="321" width="800" height="12" fill="#0d1430" />
      <g className="night-train">
        <path d="M352 306 L560 292 V324 L352 314Z" fill={`url(#${id}beam)`} />
        {[0, 1, 2].map((car) => (
          <g key={car} transform={`translate(${car * 88} 0)`}>
            <rect y="292" width="84" height="26" rx="5" fill="#d5533d" />
            <rect y="292" width="84" height="6" rx="3" fill="#f3e3c3" />
            {[0, 1, 2, 3].map((pane) => (
              <rect key={pane} x={9 + pane * 18} y="302" width="11" height="8" rx="2" fill={(car * 4 + pane) % 5 === 3 ? "#59303a" : "#ffe08a"} />
            ))}
          </g>
        ))}
        <path d="M264 292h62c16 0 26 12 28 26h-90z" fill="#b8402d" />
        <rect x="312" y="299" width="20" height="9" rx="3" fill="#ffe9b0" />
      </g>
      <path {...hills[2]} transform="translate(0 38)" />
    </svg>
  )
}

export function NightSignIn() {
  const [mode, setMode] = React.useState<Mode>("in")
  const [mail, setMail] = React.useState("")
  const [name, setName] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [stay, setStay] = React.useState(true)
  const [code, setCode] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "error" | "verified">("idle")
  const [errors, setErrors] = React.useState<{ mail?: string; name?: string; password?: string }>({})
  const [busy, setBusy] = React.useState(false)
  const [wait, setWait] = React.useState(0)

  React.useEffect(() => {
    if (!wait) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  const go = (next: Mode) => {
    setMode(next)
    setErrors({})
    setCode("")
    setStatus("idle")
  }
  const check = (need: ("mail" | "name" | "password")[]) => {
    const found = {
      mail: need.includes("mail") && !/^\S+@\S+\.\S+$/.test(mail) ? "Enter an email like you@example.com" : undefined,
      name: need.includes("name") && !name.trim() ? "Tell us what to call you" : undefined,
      password: need.includes("password") && password.length < 8 ? "Use at least 8 characters" : undefined,
    }
    setErrors(found)
    return !found.mail && !found.name && !found.password
  }
  // Replace the timers with calls to your sign-in service.
  const send = (next: Mode) => {
    setBusy(true)
    setTimeout(() => {
      setBusy(false)
      go(next)
      if (next === "code") setWait(30)
    }, 700)
  }
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (mode === "in" && check(["mail", "password"])) send("done")
    if (mode === "up" && check(["name", "mail", "password"])) send("code")
    if (mode === "forgot" && check(["mail"])) send("code")
  }
  const strength = [password.length >= 8, /[A-Z]/.test(password) && /[a-z]/.test(password), /\d|[^\w]/.test(password), password.length >= 14].filter(
    Boolean
  ).length
  const words = {
    in: ["Welcome aboard", "Sign in to see your trips and tickets."],
    up: ["Get your first ticket", "One account for every night train we run."],
    forgot: ["Lost your password?", "We’ll send a code, and then you can pick a new one."],
    code: ["Look in your mail", `We sent six digits to ${mail || "you"}.`],
    done: [`Good evening${name ? `, ${name.split(" ")[0]}` : ""}`, "Your next train leaves at 22:40 from platform 3."],
  }[mode]
  const link = "rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
  return (
    <main className="grid min-h-dvh bg-background text-sm text-foreground lg:grid-cols-[minmax(26rem,5fr)_7fr]">
      <div className="flex flex-col px-6 py-6 sm:px-10">
        <div className="flex items-center gap-2.5 font-semibold">
          <span aria-hidden className="flex size-8 items-center justify-center rounded-xl bg-[#d5533d] text-white">
            <TrainFront className="size-4.5" />
          </span>
          Slumber Rail
          <ThemeToggle className="ml-auto" />
        </div>
        <div className="relative mt-5 h-40 overflow-hidden rounded-2xl sm:h-52 lg:hidden">
          <NightTrain />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-8 lg:py-12">
          {mode === "done" && (
            <span aria-hidden className={cn("mb-5 flex size-11 items-center justify-center rounded-2xl", tones.green.soft)}>
              <Check className="size-5" />
            </span>
          )}
          <h1 className="text-2xl font-semibold tracking-tight">{words[0]}</h1>
          <p className="mt-1.5 leading-6 text-muted-foreground">{words[1]}</p>

          {(mode === "in" || mode === "up" || mode === "forgot") && (
            <form noValidate onSubmit={submit} className="mt-7 space-y-4">
              {mode === "up" && (
                <TextField
                  label="Name"
                  autoComplete="name"
                  value={name}
                  error={errors.name}
                  onValueChange={(value) => {
                    setName(value)
                    setErrors({ ...errors, name: undefined })
                  }}
                />
              )}
              <TextField
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={mail}
                error={errors.mail}
                onValueChange={(value) => {
                  setMail(value)
                  setErrors({ ...errors, mail: undefined })
                }}
              />
              {mode !== "forgot" && (
                <TextField
                  label="Password"
                  type="password"
                  autoComplete={mode === "in" ? "current-password" : "new-password"}
                  value={password}
                  error={errors.password}
                  onValueChange={(value) => {
                    setPassword(value)
                    setErrors({ ...errors, password: undefined })
                  }}
                />
              )}
              {mode === "up" && password && (
                <div>
                  <div aria-hidden className="grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={cn(
                          "h-1 rounded-full bg-foreground/10 transition-colors",
                          strength >= step && (strength < 2 ? "bg-red-500" : strength < 3 ? "bg-amber-500" : "bg-emerald-500")
                        )}
                      />
                    ))}
                  </div>
                  <p role="status" className="mt-1.5 text-xs text-muted-foreground">
                    {["Too short", "Easy to guess", "Could be longer", "Good", "Very good"][strength]}
                  </p>
                </div>
              )}
              {mode === "in" && (
                <div className="flex items-center justify-between">
                  <Checkbox label="Stay signed in" checked={stay} onCheckedChange={setStay} />
                  <button type="button" className={cn(link, "text-[13px]")} onClick={() => go("forgot")}>
                    Lost your password?
                  </button>
                </div>
              )}
              <SwankButton type="submit" variant="primary" size="lg" loading={busy} className="w-full">
                {mode === "in" ? "Sign in" : mode === "up" ? "Make an account" : "Send a code"}
              </SwankButton>
              {mode === "in" && (
                <>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="h-px flex-1 bg-border" />
                    or
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  <SwankButton type="button" size="lg" className="w-full" onClick={() => check(["mail"]) && send("code")}>
                    <KeyRound />
                    Get a code by mail
                  </SwankButton>
                </>
              )}
            </form>
          )}
          {mode === "code" && (
            <div className="mt-7 space-y-5">
              <OtpInput
                label="Code from your mail"
                value={code}
                status={status}
                onValueChange={(value) => {
                  setCode(value)
                  setStatus("idle")
                }}
                onComplete={(value) => {
                  if (value === "000000") return setStatus("error")
                  setStatus("verified")
                  setTimeout(() => go("done"), 800)
                }}
              />
              <p role="status" className="text-[13px] text-muted-foreground">
                {status === "error" ? (
                  <span className={tones.red.text}>That code is not right. Check the newest mail.</span>
                ) : wait ? (
                  `You can ask for another in ${wait} s`
                ) : (
                  <button
                    type="button"
                    className={link}
                    onClick={() => {
                      setWait(30)
                      setCode("")
                    }}
                  >
                    Send another code
                  </button>
                )}
              </p>
            </div>
          )}
          {mode === "done" && (
            <SwankButton variant="primary" size="lg" className="mt-7 w-full">
              See the ticket
              <ArrowRight />
            </SwankButton>
          )}

          <p className="mt-7 text-[13px] text-muted-foreground">
            {mode === "in" && (
              <>
                New here?{" "}
                <button type="button" className={link} onClick={() => go("up")}>
                  Make an account
                </button>
              </>
            )}
            {mode === "up" && (
              <>
                Been here before?{" "}
                <button type="button" className={link} onClick={() => go("in")}>
                  Sign in
                </button>
              </>
            )}
            {(mode === "forgot" || mode === "code") && (
              <button type="button" className={link} onClick={() => go("in")}>
                Back to sign in
              </button>
            )}
            {mode === "done" && (
              <button
                type="button"
                className={link}
                onClick={() => {
                  setPassword("")
                  go("in")
                }}
              >
                Sign out
              </button>
            )}
          </p>
        </div>
        <p className="text-xs text-muted-foreground">Night desk, every day from 18:00 to 6:00: 555 0162</p>
      </div>
      <div className="relative m-3 ml-0 overflow-hidden rounded-3xl max-lg:hidden">
        <NightTrain />
        <figure className="absolute top-8 left-8 max-w-sm text-white">
          <blockquote className="text-xl leading-8 font-medium text-balance">Fell asleep by the sea, woke up to snow and hot coffee.</blockquote>
          <figcaption className="mt-2 text-white/70">Romy, on the coast to mountain line</figcaption>
        </figure>
      </div>
    </main>
  )
}
