"use client"

import * as React from "react"
import { ArrowLeft, Check, MailCheck } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { CoverArt, coverPalettes, type CoverScene } from "@/components/swank/cover-art"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export function WelcomeBack({
  brand,
  title,
  text,
  scene = "sea",
  palette = "tide",
  caption,
  onSignIn,
  onMailLink,
  joinHref,
  className,
}: {
  brand: React.ReactNode
  title: string
  text: string
  scene?: CoverScene
  palette?: keyof typeof coverPalettes
  caption?: string
  /** Return a message when the details are wrong. */ onSignIn: (email: string, password: string) => Promise<string | void>
  onMailLink?: (email: string) => Promise<void>
  joinHref?: string
  className?: string
}) {
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [mode, setMode] = React.useState<"password" | "link">("password")
  const [state, setState] = React.useState<"open" | "busy" | "sent" | "in">("open")
  const [error, setError] = React.useState<{ email?: string; password?: string }>({})
  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    const wrong = {
      email: /^\S+@\S+\.\S+$/.test(email) ? undefined : "Enter your email address",
      password: mode === "password" && !password ? "Enter your password" : undefined,
    }
    setError(wrong)
    if (wrong.email || wrong.password) return
    setState("busy")
    if (mode === "link") {
      await onMailLink?.(email)
      setState("sent")
      return
    }
    const message = await onSignIn(email, password)
    if (message) setError({ password: message })
    setState(message ? "open" : "in")
  }
  return (
    <section className={cn("grid min-h-150 w-full bg-background p-3 text-sm md:grid-cols-2", className)}>
      <div className="flex flex-col p-5 sm:p-8">
        <div className="flex items-center gap-2 font-semibold">{brand}</div>
        <div className="m-auto w-full max-w-84 py-10">
          {state === "sent" || state === "in" ? (
            <div role="status" className="transition-[opacity,translate] duration-400 starting:translate-y-2 starting:opacity-0">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-600 text-white dark:bg-brand-500">
                {state === "sent" ? <MailCheck aria-hidden className="size-6" /> : <Check aria-hidden className="size-6" />}
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{state === "sent" ? "Look in your inbox" : "You are in"}</h2>
              <p className="mt-2 leading-6 text-muted-foreground">
                {state === "sent" ? `The link we sent to ${email} works for ten minutes.` : "Opening your workspace."}
              </p>
              <SwankButton
                className="mt-6"
                onClick={() => {
                  setState("open")
                  setPassword("")
                }}
              >
                <ArrowLeft />
                Back to sign in
              </SwankButton>
            </div>
          ) : (
            <form noValidate onSubmit={submit}>
              <h2 className="text-3xl font-semibold tracking-[-0.035em]">{title}</h2>
              <p className="mt-2 leading-6 text-muted-foreground">{text}</p>
              <div className="mt-7 space-y-4">
                <TextField
                  label="Email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  error={error.email}
                  onValueChange={(value) => {
                    setEmail(value)
                    setError({})
                  }}
                />
                <Collapse open={mode === "password"} className="-mx-0.5">
                  <div className="p-0.5">
                    <TextField
                      label="Password"
                      type="password"
                      autoComplete="current-password"
                      value={password}
                      error={error.password}
                      onValueChange={(value) => {
                        setPassword(value)
                        setError({})
                      }}
                    />
                  </div>
                </Collapse>
              </div>
              <SwankButton type="submit" variant="primary" size="lg" loading={state === "busy"} className="mt-5 h-11 w-full">
                {mode === "link" ? "Mail me a link" : "Sign in"}
              </SwankButton>
              {onMailLink && (
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === "link" ? "password" : "link")
                    setError({})
                  }}
                  className="mt-4 w-full rounded-lg py-1 text-center text-[13px] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {mode === "link" ? "Use my password instead" : "I forgot it, mail me a link"}
                </button>
              )}
            </form>
          )}
        </div>
        {joinHref && (
          <p className="text-[13px] text-muted-foreground">
            First time here?{" "}
            <a
              href={joinHref}
              className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Create an account
            </a>
          </p>
        )}
      </div>
      <div className="relative overflow-hidden rounded-3xl max-md:order-first max-md:h-36">
        <CoverArt scene={scene} palette={palette} className="absolute inset-0 size-full" />
        {caption && (
          <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/55 to-transparent p-7 pt-20 text-lg leading-snug font-medium text-balance text-white max-md:hidden">
            {caption}
          </p>
        )}
      </div>
    </section>
  )
}
