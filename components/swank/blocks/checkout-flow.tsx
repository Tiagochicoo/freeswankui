"use client"

import * as React from "react"
import { Check, Lock } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { money } from "@/components/swank/shop-card"
import { cn } from "@/lib/utils"

export type CheckoutLine = { name: string; note: string; price: number; count: number; kind: ProductKind; color: string }
export type DeliveryOption = { id: string; label: string; text: string; price: number }

export function CheckoutFlow({
  lines,
  options,
  onPay,
  className,
}: {
  lines: CheckoutLine[]
  options: DeliveryOption[]
  /** Card details stay in the form. Connect your payment provider here. */ onPay?: () => Promise<void> | void
  className?: string
}) {
  const id = React.useId()
  const [step, setStep] = React.useState(0)
  const [form, setForm] = React.useState({ email: "", name: "", street: "", city: "", code: "", card: "", expiry: "", cvc: "" })
  const [option, setOption] = React.useState(options[0].id)
  const [tried, setTried] = React.useState(false)
  const [state, setState] = React.useState<"open" | "paying" | "paid">("open")
  type Field = keyof typeof form
  const rules: Record<Field, [RegExp, string]> = {
    email: [/^\S+@\S+\.\S+$/, "Where should the receipt go?"],
    name: [/\S/, "Who opens the door?"],
    street: [/\S.*\d|\d.*\S/, "Street and number"],
    city: [/\S/, "Which city?"],
    code: [/^[\w -]{3,10}$/, "Check the postal code"],
    card: [/^(\d{4} ){3}\d{4}$/, "16 digits"],
    expiry: [/^(0[1-9]|1[0-2])\/\d\d$/, "Month and year"],
    cvc: [/^\d{3,4}$/, "3 digits"],
  }
  const need: Field[][] = [["email", "name", "street", "city", "code"], [], ["card", "expiry", "cvc"]]
  const fails = (key: Field) => !rules[key][0].test(form[key])
  const chosen = options.find((item) => item.id === option)!
  const sum = lines.reduce((total, line) => total + line.price * line.count, 0)
  const total = sum + chosen.price
  const shape = (key: Field, value: string) => {
    const digits = value.replace(/\D/g, "")
    return key === "card"
      ? digits.slice(0, 16).replace(/(.{4})(?=.)/g, "$1 ")
      : key === "expiry"
        ? digits.slice(0, 4).replace(/^(..)(?=.)/, "$1/")
        : key === "cvc"
          ? digits.slice(0, 4)
          : value
  }
  const input = (key: Field, label: string, extra?: React.ComponentProps<"input">, wide?: string) => {
    const bad = tried && fails(key)
    return (
      <div className={wide}>
        <label htmlFor={`${id}-${key}`} className="mb-1.5 block font-medium">
          {label}
        </label>
        <input
          id={`${id}-${key}`}
          value={form[key]}
          aria-invalid={bad}
          aria-describedby={bad ? `${id}-${key}-error` : undefined}
          onChange={(event) => setForm({ ...form, [key]: shape(key, event.target.value) })}
          className="h-10 w-full rounded-xl bg-background px-3.5 tabular-nums ring-1 ring-border transition-shadow outline-none focus:ring-2 focus:ring-ring aria-invalid:ring-red-500 dark:bg-input/30"
          {...extra}
        />
        {bad && (
          <p id={`${id}-${key}-error`} className="mt-1 text-[13px] text-red-700 dark:text-red-400">
            {rules[key][1]}
          </p>
        )}
      </div>
    )
  }
  const next = async (event: React.FormEvent) => {
    event.preventDefault()
    if (need[step].some(fails)) {
      setTried(true)
      return
    }
    setTried(false)
    if (step < 2) {
      setStep(step + 1)
      return
    }
    setState("paying")
    await onPay?.()
    setState("paid")
  }
  const steps = [
    { title: "Address", done: `${form.name}, ${form.street}, ${form.city}` },
    { title: "Delivery", done: `${chosen.label}, ${chosen.price ? money(chosen.price) : "free"}` },
    { title: "Payment", done: "" },
  ]
  const body = [
    <div key="a" className="grid gap-4 sm:grid-cols-6">
      {input("email", "Email", { type: "email", autoComplete: "email" }, "sm:col-span-6")}
      {input("name", "Full name", { autoComplete: "name" }, "sm:col-span-6")}
      {input("street", "Street and number", { autoComplete: "street-address" }, "sm:col-span-6")}
      {input("city", "City", { autoComplete: "address-level2" }, "sm:col-span-4")}
      {input("code", "Postal code", { autoComplete: "postal-code" }, "sm:col-span-2")}
    </div>,
    <div key="b" role="radiogroup" aria-label="Delivery" className="space-y-2.5">
      {options.map((item) => (
        <label
          key={item.id}
          className="flex cursor-pointer items-center gap-3.5 rounded-2xl p-4 ring-1 ring-border transition-shadow has-checked:ring-2 has-checked:ring-brand-600 has-focus-visible:ring-2 has-focus-visible:ring-ring dark:has-checked:ring-brand-500"
        >
          <input
            type="radio"
            name={`${id}-delivery`}
            checked={option === item.id}
            onChange={() => setOption(item.id)}
            className="size-4 accent-brand-600"
          />
          <span className="flex-1">
            <span className="block font-medium">{item.label}</span>
            <span className="block text-muted-foreground">{item.text}</span>
          </span>
          <span className="font-medium tabular-nums">{item.price ? money(item.price) : "Free"}</span>
        </label>
      ))}
    </div>,
    <div key="c" className="grid grid-cols-2 gap-4">
      {input("card", "Card number", { inputMode: "numeric", autoComplete: "cc-number", placeholder: "0000 0000 0000 0000" }, "col-span-2")}
      {input("expiry", "Expires", { inputMode: "numeric", autoComplete: "cc-exp", placeholder: "MM/YY" })}
      {input("cvc", "Security code", { inputMode: "numeric", autoComplete: "cc-csc", placeholder: "123" })}
    </div>,
  ]
  if (state === "paid")
    return (
      <section className={cn("mx-auto flex min-h-120 w-full max-w-md flex-col items-center justify-center px-5 text-center", className)}>
        <span className="flex size-16 items-center justify-center rounded-full bg-emerald-600 text-white transition-[scale] duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] starting:scale-0">
          <Check aria-hidden className="size-8" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">Thank you, {form.name.split(" ")[0]}</h2>
        <p className="mt-2 leading-7 text-muted-foreground">We are wrapping your order. The receipt went to {form.email}.</p>
      </section>
    )
  return (
    <section className={cn("mx-auto grid w-full max-w-5xl gap-8 px-5 py-12 text-sm md:grid-cols-[1.35fr_1fr]", className)}>
      <form noValidate onSubmit={next} className="space-y-3">
        {steps.map((item, i) => (
          <div key={item.title} className={cn("rounded-3xl bg-card p-5 ring-1 ring-border/70 transition-shadow", step === i && "shadow-xs")}>
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums",
                  i < step ? "bg-emerald-600 text-white" : i === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                )}
              >
                {i < step ? <Check aria-label="Done" className="size-4" /> : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className={cn("text-base font-semibold", i > step && "text-muted-foreground")}>{item.title}</h2>
                {i < step && <p className="truncate text-muted-foreground">{item.done}</p>}
              </div>
              {i < step && (
                <SwankButton
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setTried(false)
                    setStep(i)
                  }}
                >
                  Change
                </SwankButton>
              )}
            </div>
            <Collapse open={step === i}>
              <div className="px-0.5 pt-5 pb-0.5">
                {body[i]}
                <SwankButton type="submit" size="lg" variant="primary" loading={state === "paying"} className="mt-5 h-11 w-full">
                  {i < 2 ? "Continue" : `Pay ${money(total)}`}
                </SwankButton>
              </div>
            </Collapse>
          </div>
        ))}
      </form>
      <aside aria-label="Order summary" className="self-start rounded-3xl bg-muted/50 p-5 max-md:order-first md:sticky md:top-6">
        <ul className="space-y-4">
          {lines.map((line) => (
            <li key={line.name} className="flex items-center gap-3">
              <span className="relative size-14 shrink-0 rounded-xl bg-background p-1 ring-1 ring-border/70">
                <ProductArt kind={line.kind} color={line.color} />
                <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-foreground text-[11px] font-medium text-background tabular-nums">
                  {line.count}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{line.name}</span>
                <span className="block text-muted-foreground">{line.note}</span>
              </span>
              <span className="tabular-nums">{money(line.price * line.count)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-2 border-t border-border/70 pt-4 tabular-nums">
          <div className="flex justify-between text-muted-foreground">
            <dt>Items</dt>
            <dd>{money(sum)}</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>{chosen.label}</dt>
            <dd>{chosen.price ? money(chosen.price) : "Free"}</dd>
          </div>
          <div className="flex justify-between border-t border-border/70 pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{money(total)}</dd>
          </div>
        </dl>
        <p className="mt-4 flex items-center gap-2 text-[13px] text-muted-foreground">
          <Lock aria-hidden className="size-3.5" />
          Paid over an encrypted connection
        </p>
      </aside>
    </section>
  )
}
