"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, Check, RotateCcw, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { ProgressRing } from "@/components/swank/progress-ring"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type QuizQuestion = { id: string; text: string; /** Shown after answering. */ why?: string } & (
  | { kind: "choice"; options: string[]; /** Places of the right options, starting at 0. More than one lets people pick several. */ right: number[] }
  | { kind: "blank"; /** Every spelling that counts as right. */ right: string[] }
  | { kind: "order"; /** The items in the right order. They are shown mixed up. */ items: string[] }
)
export type QuizResult = { id: string; right: boolean }

export type QuizPlayerProps = {
  title: string
  /** Asked in this order. Each is a choice, a blank or a list to put in order. */
  questions: QuizQuestion[]
  /** Called with the result of every question when the quiz ends. */
  onFinish?: (results: QuizResult[]) => void
  className?: string
}

/** Mixes a list the same way every time, and never leaves it as it was. */
function mix(items: string[]) {
  const mixed = items
    .map((item, i) => ({ item, key: Math.sin((i + 1) * 12.9 + item.length * 7.3) }))
    .sort((a, b) => a.key - b.key)
    .map(({ item }) => item)
  return items.length > 1 && mixed.every((item, i) => item === items[i]) ? [...mixed.slice(1), mixed[0]] : mixed
}
const plain = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

export function QuizPlayer({ title, questions, onFinish, className }: QuizPlayerProps) {
  const [at, setAt] = React.useState(0)
  const [results, setResults] = React.useState<QuizResult[]>([])
  const [picked, setPicked] = React.useState<number[]>([])
  const [text, setText] = React.useState("")
  const [line, setLine] = React.useState<string[]>([])
  const heading = React.useRef<HTMLHeadingElement>(null)
  const question = questions[at] as QuizQuestion | undefined
  const result = question && results.find((one) => one.id === question.id)
  const score = results.filter((one) => one.right).length
  const mixed = question?.kind === "order" ? (line.length ? line : mix(question.items)) : []
  const ready = question?.kind === "choice" ? picked.length > 0 : question?.kind === "blank" ? text.trim() !== "" : true
  const check = () => {
    if (!question || !ready || result) return
    const right =
      question.kind === "choice"
        ? picked.length === question.right.length && picked.every((one) => question.right.includes(one))
        : question.kind === "blank"
          ? question.right.some((one) => plain(one) === plain(text))
          : mixed.every((one, i) => one === question.items[i])
    setResults([...results, { id: question.id, right }])
    // The answer can't be changed now, so Enter should go on to the next question.
    requestAnimationFrame(() => heading.current?.closest("form")?.querySelector<HTMLElement>("[type=submit]")?.focus())
  }
  const next = () => {
    if (at === questions.length - 1) onFinish?.(results)
    setAt(at + 1)
    setPicked([])
    setText("")
    setLine([])
    requestAnimationFrame(() => heading.current?.focus())
  }
  const move = (i: number, by: number) => {
    const list = [...mixed]
    ;[list[i], list[i + by]] = [list[i + by], list[i]]
    setLine(list)
  }
  const again = () => {
    setAt(0)
    setResults([])
    requestAnimationFrame(() => heading.current?.focus())
  }
  return (
    <section aria-label={title} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="px-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate font-medium text-muted-foreground">{title}</p>
          <p className="shrink-0 text-xs text-muted-foreground tabular-nums">{question ? `${at + 1} of ${questions.length}` : "Done"}</p>
        </div>
        <div aria-hidden className="mt-2.5 flex gap-1">
          {questions.map((one, i) => {
            const done = results.find((other) => other.id === one.id)
            return (
              <span
                key={one.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-300",
                  done ? (done.right ? "bg-emerald-500" : "bg-red-500") : i === at ? "bg-foreground/30" : "bg-foreground/10"
                )}
              />
            )
          })}
        </div>
      </div>
      {question ? (
        <form
          key={question.id}
          onSubmit={(event) => {
            event.preventDefault()
            if (result) next()
            else check()
          }}
          className="px-5 pt-5 pb-5 transition-[opacity,translate] duration-300 starting:translate-x-4 starting:opacity-0 motion-reduce:transition-none"
        >
          <h3 ref={heading} tabIndex={-1} className="text-lg leading-6 font-semibold tracking-[-0.02em] text-balance outline-none">
            {question.text}
          </h3>
          {question.kind === "choice" && (
            <fieldset className="mt-4 space-y-2" disabled={Boolean(result)}>
              <legend className="mb-2 text-xs text-muted-foreground">
                {question.right.length > 1 ? `Pick ${question.right.length}` : "Pick one"}
              </legend>
              {question.options.map((option, i) => {
                const mine = picked.includes(i)
                const good = question.right.includes(i)
                return (
                  <label
                    key={option}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm ring-1 ring-border transition-[background-color,box-shadow] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-disabled:cursor-default",
                      !result && "hover:bg-muted/50",
                      !result && mine && "bg-brand-500/8 ring-2 ring-brand-500",
                      result && good && "bg-emerald-500/10 ring-2 ring-emerald-500",
                      result && mine && !good && "bg-red-500/10 ring-2 ring-red-500",
                      result && !mine && !good && "opacity-55"
                    )}
                  >
                    <input
                      type={question.right.length > 1 ? "checkbox" : "radio"}
                      name={question.id}
                      className="sr-only"
                      checked={mine}
                      onChange={() => setPicked(question.right.length > 1 ? (mine ? picked.filter((one) => one !== i) : [...picked, i]) : [i])}
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold",
                        result && good
                          ? "bg-emerald-600 text-white"
                          : result && mine
                            ? "bg-red-600 text-white"
                            : mine
                              ? "bg-brand-600 text-white dark:bg-brand-500"
                              : "bg-foreground/7 text-muted-foreground"
                      )}
                    >
                      {result && good ? <Check className="size-3.5" /> : result && mine ? <X className="size-3.5" /> : String.fromCharCode(65 + i)}
                    </span>
                    {option}
                  </label>
                )
              })}
            </fieldset>
          )}
          {question.kind === "blank" && (
            <div className="mt-4">
              <TextField label="Your answer" value={text} onValueChange={setText} disabled={Boolean(result)} autoComplete="off" />
              {result && !result.right && (
                <p className="mt-2">
                  <span className="text-muted-foreground">The answer is</span> <span className="font-semibold">{question.right[0]}</span>
                </p>
              )}
            </div>
          )}
          {question.kind === "order" && (
            <ol className="mt-4 space-y-1.5" aria-label="Put these in order">
              {mixed.map((item, i) => {
                const good = item === question.items[i]
                return (
                  <li
                    key={item}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-xl px-3 py-1.5 text-sm ring-1 ring-border",
                      result && (good ? "bg-emerald-500/10 ring-emerald-500" : "bg-red-500/10 ring-red-500")
                    )}
                  >
                    <span className="w-4 text-center font-semibold text-muted-foreground tabular-nums">{i + 1}</span>
                    <span className="flex-1">{item}</span>
                    {result ? (
                      !good && <span className="text-xs text-muted-foreground tabular-nums">should be {question.items.indexOf(item) + 1}</span>
                    ) : (
                      <span className="flex">
                        <IconButton small label={`Move ${item} up`} disabled={i === 0} onClick={() => move(i, -1)}>
                          <ArrowUp />
                        </IconButton>
                        <IconButton small label={`Move ${item} down`} disabled={i === mixed.length - 1} onClick={() => move(i, 1)}>
                          <ArrowDown />
                        </IconButton>
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          )}
          <div aria-live="polite">
            {result && (
              <div
                className={cn(
                  "mt-4 rounded-xl px-3.5 py-3 text-pretty transition-[opacity,translate] duration-300 starting:translate-y-2 starting:opacity-0",
                  result.right ? "bg-emerald-500/12 text-emerald-900 dark:text-emerald-200" : "bg-red-500/10 text-red-900 dark:text-red-200"
                )}
              >
                <p className="font-semibold">{result.right ? "That is right" : "Not quite"}</p>
                {question.why && <p className="mt-0.5">{question.why}</p>}
              </div>
            )}
          </div>
          <SwankButton type="submit" variant="primary" size="lg" disabled={!ready} className="mt-5 w-full">
            {result ? (at === questions.length - 1 ? "See your score" : "Next question") : "Check"}
          </SwankButton>
        </form>
      ) : (
        <div className="px-5 pt-7 pb-5">
          <div className="flex flex-col items-center text-center">
            <ProgressRing label="Score" value={score} max={questions.length} size={112} />
            <h3 ref={heading} tabIndex={-1} className="mt-3 text-lg font-semibold tracking-[-0.02em] outline-none">
              {score} of {questions.length} right
            </h3>
            <p className="text-muted-foreground">
              {score === questions.length
                ? "Every single one. Well done!"
                : score * 2 >= questions.length
                  ? "Good work. Here is what to look at again."
                  : "Read through these and give it another go."}
            </p>
          </div>
          <ul className="mt-5 divide-y divide-border/70 border-y border-border/70">
            {questions.map((one) => {
              const good = results.find((other) => other.id === one.id)?.right
              return (
                <li key={one.id} className="flex gap-2.5 py-2.5">
                  <span
                    className={cn(
                      "mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full text-white",
                      good ? "bg-emerald-600" : "bg-red-600"
                    )}
                  >
                    {good ? <Check aria-label="Right" className="size-3" /> : <X aria-label="Wrong" className="size-3" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium text-pretty">{one.text}</span>
                    {!good && (
                      <span className="block text-muted-foreground">
                        {one.kind === "choice"
                          ? one.right.map((i) => one.options[i]).join(", ")
                          : one.kind === "blank"
                            ? one.right[0]
                            : one.items.join(", ")}
                      </span>
                    )}
                  </span>
                </li>
              )
            })}
          </ul>
          <SwankButton className="mt-4 w-full" size="lg" onClick={again}>
            <RotateCcw /> Try again
          </SwankButton>
        </div>
      )}
    </section>
  )
}
