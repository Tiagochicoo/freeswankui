"use client"

import * as React from "react"
import { ArrowLeft, MailCheck } from "lucide-react"

import { CoverArt } from "@/components/swank/cover-art"
import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { messageOf } from "@/components/saas/act"
import { Brand } from "@/components/saas/brand"
import { AppLink, insideOnly, TextLink, useNav } from "@/components/saas/nav"
import { auth, useSession } from "@/lib/saas/auth"
import { product } from "@/lib/saas/config"
import { isEmail } from "@/lib/saas/format"
import { refresh } from "@/lib/saas/use-data"

function AuthFrame({ title, text, children, footer }: { title: string; text: React.ReactNode; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <main className="grid min-h-dvh bg-background text-sm lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-5 py-5 sm:px-8">
        <div className="flex items-center justify-between">
          <AppLink to="/" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <Brand />
          </AppLink>
          <ThemeToggle />
        </div>
        <div className="m-auto w-full max-w-88 py-12">
          <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.035em] text-balance">{title}</h1>
          <div className="mt-2 leading-6 text-pretty text-muted-foreground">{text}</div>
          <div className="mt-8">{children}</div>
          {footer && <p className="mt-7 text-[13px] text-muted-foreground">{footer}</p>}
        </div>
      </div>
      <div className="p-3 max-lg:hidden">
        <figure className="relative flex h-full flex-col justify-end overflow-hidden rounded-3xl">
          <CoverArt scene="hills" palette="night" className="absolute inset-0 size-full" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
          <div className="relative p-10 text-white xl:p-14">
            <blockquote className="max-w-lg text-2xl leading-snug font-medium tracking-[-0.025em] text-balance xl:text-[28px]">
              Monday used to be for finding out what was late. Now we know on Thursday, and Monday is for work.
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <SwankAvatar name="Romy Keller" className="size-10" />
              <span className="leading-5">
                <span className="block font-medium">Romy Keller</span>
                <span className="block text-white/70">Runs a studio of nine</span>
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </main>
  )
}

/** Tells visitors of the sample that nothing is checked. Delete it once real sign-in works. */
function SampleNote({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 rounded-xl border border-dashed border-foreground/20 px-3.5 py-2.5 text-[13px] leading-5 text-pretty text-muted-foreground">{children}</p>
}

function Problem({ children }: { children?: string }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-[13px] leading-5 text-pretty text-red-800 dark:text-red-300">
      {children}
    </p>
  )
}

/** Runs the form, keeps its state and moves to the first wrong field. */
function useSubmit(run: () => Promise<void>) {
  const [tried, setTried] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<string>()
  const onSubmit = (ready: boolean) => async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setTried(true)
    setProblem(undefined)
    if (!ready) return void requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus())
    setBusy(true)
    try {
      await run()
    } catch (error) {
      setProblem(messageOf(error))
    }
    setBusy(false)
  }
  return { tried, busy, problem, onSubmit }
}

/** People who are signed in have no use for these pages. */
function useSkipWhenSignedIn() {
  const session = useSession()
  const nav = useNav()
  const latest = React.useRef(nav)
  React.useEffect(() => {
    latest.current = nav
  })
  React.useEffect(() => {
    if (!session) return
    const { go, param } = latest.current
    const inside = insideOnly(param("next"))
    go(session.ready ? (inside ?? "/dashboard") : `/onboarding${inside ? `?next=${encodeURIComponent(inside)}` : ""}`, { replace: true })
  }, [session])
}

export function SignIn() {
  useSkipWhenSignedIn()
  const [email, setEmail] = React.useState("ana@studiomarlow.example")
  const [password, setPassword] = React.useState("sample")
  const wrong = { email: isEmail(email) ? undefined : "Enter your email address", password: password ? undefined : "Enter your password" }
  const form = useSubmit(async () => {
    await auth.signIn(email.trim(), password)
    refresh(true)
  })
  return (
    <AuthFrame
      title="Welcome back"
      text="Sign in to see what is due."
      footer={
        <>
          New here? <TextLink to="/sign-up">Create an account</TextLink>
        </>
      }
    >
      <form noValidate onSubmit={form.onSubmit(!wrong.email && !wrong.password)} className="space-y-4">
        <Problem>{form.problem}</Problem>
        <TextField label="Email" type="email" autoComplete="email" value={email} onValueChange={setEmail} error={form.tried ? wrong.email : undefined} />
        <TextField label="Password" type="password" autoComplete="current-password" value={password} onValueChange={setPassword} error={form.tried ? wrong.password : undefined} />
        <SwankButton type="submit" variant="primary" size="lg" loading={form.busy} className="w-full">
          Sign in
        </SwankButton>
      </form>
      <p className="mt-4 text-center text-[13px]">
        <TextLink to="/forgot-password">I forgot my password</TextLink>
      </p>
      <SampleNote>This is a sample. Any email and password work, and they are not checked, sent or saved as an account.</SampleNote>
    </AuthFrame>
  )
}

export function SignUp() {
  useSkipWhenSignedIn()
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const wrong = {
    name: name.trim() ? undefined : "What should we call you?",
    email: isEmail(email) ? undefined : "Enter your email address",
    password: password.length >= 8 ? undefined : "Use at least 8 characters",
  }
  const form = useSubmit(async () => {
    await auth.signUp(name.trim(), email.trim(), password)
    refresh(true)
  })
  return (
    <AuthFrame
      title="Create your account"
      text="Free for three projects. No card needed."
      footer={
        <>
          Have an account? <TextLink to="/sign-in">Sign in</TextLink>
        </>
      }
    >
      <form noValidate onSubmit={form.onSubmit(!wrong.name && !wrong.email && !wrong.password)} className="space-y-4">
        <Problem>{form.problem}</Problem>
        <TextField label="Name" autoComplete="name" value={name} onValueChange={setName} error={form.tried ? wrong.name : undefined} />
        <TextField label="Work email" type="email" autoComplete="email" value={email} onValueChange={setEmail} error={form.tried ? wrong.email : undefined} />
        <TextField label="Password" type="password" autoComplete="new-password" hint="At least 8 characters" value={password} onValueChange={setPassword} error={form.tried ? wrong.password : undefined} />
        <SwankButton type="submit" variant="primary" size="lg" loading={form.busy} className="w-full">
          Create account
        </SwankButton>
      </form>
      <p className="mt-4 text-xs leading-5 text-pretty text-muted-foreground">
        By going on you agree to the <TextLink to="/terms">terms</TextLink> and the <TextLink to="/privacy">privacy policy</TextLink>.
      </p>
      <SampleNote>This is a sample. No account is created, and your password is not sent or saved. Make one up.</SampleNote>
    </AuthFrame>
  )
}

export function ForgotPassword() {
  const nav = useNav()
  const [email, setEmail] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const wrong = isEmail(email) ? undefined : "Enter your email address"
  const form = useSubmit(async () => {
    await auth.sendReset(email.trim())
    setSent(true)
  })
  const back = (
    <TextLink to="/sign-in">
      <ArrowLeft aria-hidden className="mr-1 inline size-3.5" />
      Back to sign in
    </TextLink>
  )
  if (sent)
    return (
      <AuthFrame title="Look in your inbox" text={`If ${email.trim()} has an account, a link is on its way. It works for one hour.`} footer={back}>
        <span className="flex size-12 items-center justify-center rounded-2xl bg-muted">
          <MailCheck aria-hidden className="size-5" />
        </span>
        <SampleNote>No email was sent, because this is a sample. The link in it would open the next page.</SampleNote>
        <SwankButton className="mt-3" onClick={() => nav.go("/reset-password")}>
          Open that page
        </SwankButton>
      </AuthFrame>
    )
  return (
    <AuthFrame title="Forgot your password?" text="It happens. We will send you a link to choose a new one." footer={back}>
      <form noValidate onSubmit={form.onSubmit(!wrong)} className="space-y-4">
        <Problem>{form.problem}</Problem>
        <TextField label="Email" type="email" autoComplete="email" value={email} onValueChange={setEmail} error={form.tried ? wrong : undefined} />
        <SwankButton type="submit" variant="primary" size="lg" loading={form.busy} className="w-full">
          Send the link
        </SwankButton>
      </form>
    </AuthFrame>
  )
}

export function ResetPassword() {
  const [password, setPassword] = React.useState("")
  const [done, setDone] = React.useState(false)
  const wrong = password.length >= 8 ? undefined : "Use at least 8 characters"
  const form = useSubmit(async () => {
    await auth.resetPassword(password)
    setDone(true)
  })
  if (done) return <AuthFrame title="Your password is changed" text="Use the new one from now on."><TextLink to="/sign-in">Go to sign in</TextLink></AuthFrame>
  return (
    <AuthFrame title="Choose a new password" text="You will use it the next time you sign in.">
      <form noValidate onSubmit={form.onSubmit(!wrong)} className="space-y-4">
        <Problem>{form.problem}</Problem>
        <TextField label="New password" type="password" autoComplete="new-password" hint="At least 8 characters" value={password} onValueChange={setPassword} error={form.tried ? wrong : undefined} />
        <SwankButton type="submit" variant="primary" size="lg" loading={form.busy} className="w-full">
          Save password
        </SwankButton>
      </form>
      <SampleNote>This is a sample, so nothing changes. In {product.name} with real accounts, this page needs the code from the email.</SampleNote>
    </AuthFrame>
  )
}
