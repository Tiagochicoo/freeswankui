"use client"

import * as React from "react"
import { Check, CreditCard } from "lucide-react"

import { cn } from "@/lib/utils"

export type CardDetails = {
  /** Digits only. */
  number: string
  /** Four digits, month then year, such as "0829". */
  expiry: string
  code: string
}

type Network = { name: string; starts: RegExp; groups: number[]; lengths: number[]; code: number; paint: string }

const networks: Network[] = [
  { name: "American Express", starts: /^3[47]/, groups: [4, 6, 5], lengths: [15], code: 4, paint: "from-teal-600 to-cyan-900" },
  { name: "Visa", starts: /^4/, groups: [4, 4, 4, 4, 3], lengths: [13, 16, 19], code: 3, paint: "from-indigo-600 to-blue-950" },
  {
    name: "Mastercard",
    starts: /^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/,
    groups: [4, 4, 4, 4],
    lengths: [16],
    code: 3,
    paint: "from-orange-700 to-rose-950",
  },
  { name: "Discover", starts: /^(6011|65|64[4-9])/, groups: [4, 4, 4, 4, 3], lengths: [16, 19], code: 3, paint: "from-amber-700 to-stone-900" },
  { name: "Diners Club", starts: /^(30[0-5]|36|38|39)/, groups: [4, 6, 4], lengths: [14], code: 3, paint: "from-slate-500 to-slate-800" },
  { name: "JCB", starts: /^35(2[89]|[3-8])/, groups: [4, 4, 4, 4, 3], lengths: [16, 19], code: 3, paint: "from-emerald-700 to-emerald-950" },
]
const unknown: Network = { name: "", starts: /^/, groups: [4, 4, 4, 4, 3], lengths: [16, 19], code: 3, paint: "from-neutral-600 to-neutral-900" }
const networkOf = (number: string) => networks.find((one) => one.starts.test(number)) ?? unknown
const onlyDigits = (text: string) => text.replace(/\D/g, "")
const group = (digits: string, sizes: number[]) => {
  let from = 0
  return sizes.flatMap((size) => digits.slice(from, (from += size)) || []).join(" ")
}

/** The check digit every card number carries. It finds typing mistakes, not whether the card is real. */
export function passesCheckDigit(number: string) {
  const sum = [...number].reverse().reduce((total, digit, i) => {
    const value = Number(digit) * (i % 2 ? 2 : 1)
    return total + (value > 9 ? value - 9 : value)
  }, 0)
  return number.length > 0 && sum % 10 === 0
}

/** What is wrong with the details, by field. An empty object means they could be a real card. */
export function cardProblems({ number, expiry, code }: CardDetails, today = new Date()): Partial<Record<keyof CardDetails, string>> {
  const network = networkOf(number)
  const [month, year] = [Number(expiry.slice(0, 2)), 2000 + Number(expiry.slice(2))]
  return {
    ...(!network.lengths.includes(number.length)
      ? { number: "The card number is not complete." }
      : !passesCheckDigit(number) && { number: "Check the card number for a typing mistake." }),
    ...(expiry.length < 4 || month < 1 || month > 12
      ? { expiry: "Type the month and year on the card." }
      : new Date(year, month, 1) <= today && { expiry: "This card has run out." }),
    ...(code.length !== network.code && { code: `The code has ${network.code} digits.` }),
  }
}

export type CardNumberFieldProps = {
  label: string
  value: CardDetails
  onValueChange: (value: CardDetails) => void
  /** The name on the drawn card. */
  holder?: string
  /** Hides the drawn card above the field. */
  plain?: boolean
  /** Shows every problem at once, for when someone tries to go on. */
  showProblems?: boolean
  disabled?: boolean
  className?: string
}

/**
 * Card details are sensitive. Do not store them or send them to your own server.
 * To take real payments, use the hosted fields of a payment provider in place of these inputs.
 */
export function CardNumberField({
  label,
  value,
  onValueChange,
  holder = "Your name",
  plain,
  showProblems,
  disabled,
  className,
}: CardNumberFieldProps) {
  const id = React.useId()
  const inputs = {
    number: React.useRef<HTMLInputElement>(null),
    expiry: React.useRef<HTMLInputElement>(null),
    code: React.useRef<HTMLInputElement>(null),
  }
  const caret = React.useRef<number | null>(null)
  const [left, setLeft] = React.useState<Partial<Record<keyof CardDetails, boolean>>>({})
  const [turned, setTurned] = React.useState(false)
  const network = networkOf(value.number)
  const text = group(value.number, network.groups)
  const problems = cardProblems(value)
  const seen = (["number", "expiry", "code"] as const).filter((part) => problems[part] && (showProblems || (left[part] && value[part])))
  const expiry = value.expiry.length > 2 ? `${value.expiry.slice(0, 2)} / ${value.expiry.slice(2)}` : value.expiry

  // Put the caret back after the same digit, because the spaces around it may have moved.
  React.useLayoutEffect(() => {
    const field = inputs.number.current
    if (caret.current === null || !field) return
    let place = 0
    for (let rest = caret.current; rest > 0 && place < text.length; place++) if (/\d/.test(text[place])) rest--
    field.setSelectionRange(place, place)
    caret.current = null
  })

  const shared = (part: keyof CardDetails) => ({
    ref: inputs[part],
    inputMode: "numeric" as const,
    disabled,
    "aria-invalid": seen.includes(part) || undefined,
    "aria-describedby": seen.length ? `${id}-note` : undefined,
    onBlur: () => {
      setLeft((old) => ({ ...old, [part]: true }))
      if (part === "code") setTurned(false)
    },
    onKeyDown: (event: React.KeyboardEvent) => {
      // Deleting in an empty part goes back to the one before it.
      if (event.key !== "Backspace" || value[part]) return
      const before = part === "code" ? "expiry" : part === "expiry" ? "number" : null
      if (!before) return
      event.preventDefault()
      inputs[before].current?.focus()
    },
  })
  const box =
    "relative h-10 min-w-0 bg-transparent px-3 tabular-nums outline-none transition-[box-shadow] placeholder:text-muted-foreground/70 focus:z-10 focus:ring-2 focus:ring-ring/60 aria-invalid:z-10 aria-invalid:ring-1 aria-invalid:ring-red-500 aria-invalid:focus:ring-2 disabled:opacity-50 pointer-coarse:h-11 pointer-coarse:text-base"
  const shown = network.groups.slice(0, value.number.length > 16 ? 5 : 4).map((size, i, all) => {
    const from = all.slice(0, i).reduce((sum, one) => sum + one, 0)
    return Array.from({ length: size }, (_, j) => value.number[from + j] ?? "•").join("")
  })
  const face =
    "absolute inset-0 overflow-hidden rounded-2xl bg-linear-to-br text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_1px_2px_rgb(0_0_0/0.2),0_18px_36px_-14px_rgb(0_0_0/0.45)] backface-hidden"
  const shine = <span className="absolute -top-1/2 -right-1/4 size-full rounded-full bg-white/12 blur-2xl" />

  return (
    <fieldset className={cn("w-full max-w-sm min-w-0 text-[13px]", className)}>
      {!plain && (
        <div aria-hidden className="@container mb-5 perspective-[1000px]">
          <div
            className={cn(
              "relative aspect-[1.586] w-full transition-transform duration-600 ease-[cubic-bezier(0.3,0.9,0.3,1)] transform-3d motion-reduce:transition-none",
              turned && "rotate-y-180"
            )}
          >
            <div className={cn(face, network.paint)}>
              {shine}
              <div className="relative flex h-full flex-col p-[7%]">
                <div className="flex items-start justify-between">
                  <svg viewBox="0 0 40 30" className="w-[13%]">
                    <rect width="40" height="30" rx="6" fill="#e7cf97" />
                    <path d="M0 10h13M0 20h13M27 10h13M27 20h13M13 0v30M27 0v30M13 15h14" stroke="#8a6f35" strokeOpacity=".55" fill="none" />
                  </svg>
                  <span key={network.name} className="text-sm font-semibold tracking-tight italic transition-opacity duration-300 starting:opacity-0">
                    {network.name}
                  </span>
                </div>
                <p className="mt-auto flex gap-[0.6em] font-mono text-[clamp(0.9rem,5cqw,1.2rem)] whitespace-nowrap tabular-nums">
                  {shown.map((part, i) => (
                    <span key={i}>{part}</span>
                  ))}
                </p>
                <div className="mt-[5%] flex items-end justify-between text-xs">
                  <span className="truncate pr-4 font-medium">{holder}</span>
                  <span className="font-mono tabular-nums">{expiry || "MM / YY"}</span>
                </div>
              </div>
            </div>
            <div className={cn(face, network.paint, "rotate-y-180")}>
              {shine}
              <div className="relative mt-[9%] h-[20%] bg-black/70" />
              <div className="relative mx-[7%] mt-[7%] flex h-[17%] items-center justify-end rounded-sm bg-white/90 px-3 font-mono text-sm text-neutral-900 italic tabular-nums">
                {value.code.padEnd(network.code, "•")}
              </div>
            </div>
          </div>
        </div>
      )}
      <legend className="mb-1.5 leading-5 font-medium">{label}</legend>
      <div className="grid grid-cols-2 rounded-xl bg-background shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-border dark:bg-input/30">
        <div className="relative col-span-2 border-b border-border">
          <input
            {...shared("number")}
            aria-label="Card number"
            autoComplete="cc-number"
            placeholder="0000 0000 0000 0000"
            value={text}
            onChange={(event) => {
              const typed = event.target.value
              const before = onlyDigits(typed.slice(0, event.target.selectionStart ?? typed.length)).length
              let digits = onlyDigits(typed)
              // Deleting only a space should take the digit before it too.
              const erased =
                (event.nativeEvent as InputEvent).inputType === "deleteContentBackward" &&
                digits === value.number &&
                typed.length < text.length &&
                before > 0
              if (erased) digits = digits.slice(0, before - 1) + digits.slice(before)
              const next = networkOf(digits)
              digits = digits.slice(0, Math.max(...next.lengths))
              caret.current = erased ? before - 1 : before
              onValueChange({ ...value, number: digits, code: value.code.slice(0, next.code) })
              const full = digits.length === (next.lengths.length > 1 ? 16 : next.lengths[0])
              if (digits.length > value.number.length && full && before === digits.length && passesCheckDigit(digits)) inputs.expiry.current?.focus()
            }}
            className={cn(box, "w-full rounded-t-xl pr-32")}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 z-20 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            {network.name || <CreditCard aria-hidden className="size-4" />}
            {!problems.number && <Check aria-hidden strokeWidth={2.5} className="size-3.5 text-emerald-600 dark:text-emerald-400" />}
          </span>
        </div>
        <input
          {...shared("expiry")}
          aria-label="Expiry date, month and year"
          autoComplete="cc-exp"
          placeholder="MM / YY"
          value={expiry}
          onChange={(event) => {
            let digits = onlyDigits(event.target.value)
            // Browsers may fill in "08/2029".
            if (digits.length === 6) digits = digits.slice(0, 2) + digits.slice(4)
            // No month starts with 2 to 9, so a zero must come first.
            if (/^[2-9]/.test(digits)) digits = `0${digits}`
            digits = digits.slice(0, 4)
            onValueChange({ ...value, expiry: digits })
            if (digits.length === 4 && value.expiry.length < 4) inputs.code.current?.focus()
          }}
          className={cn(box, "rounded-bl-xl")}
        />
        <input
          {...shared("code")}
          aria-label="Security code"
          autoComplete="cc-csc"
          placeholder={network.code === 4 ? "4-digit code" : "3-digit code"}
          value={value.code}
          onFocus={() => setTurned(true)}
          onChange={(event) => onValueChange({ ...value, code: onlyDigits(event.target.value).slice(0, network.code) })}
          className={cn(box, "rounded-br-xl border-l border-border")}
        />
      </div>
      <p id={`${id}-note`} role="alert" className="mt-1.5 min-h-4 text-xs leading-4 text-red-700 dark:text-red-400">
        {seen.length > 0 && problems[seen[0]]}
      </p>
    </fieldset>
  )
}
