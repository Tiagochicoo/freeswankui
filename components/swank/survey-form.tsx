"use client"

import * as React from "react"
import { ArrowLeft, Check } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Rating } from "@/components/swank/rating"
import { TextArea } from "@/components/swank/text-area"
import { cn } from "@/lib/utils"

export type SurveyAnswer = string | number | string[]
export type SurveyAnswers = Record<string, SurveyAnswer | undefined>
export type SurveyQuestion = {
  id: string
  text: string
  /** A quiet line under the question. */
  help?: string
  /** People can skip it. */
  optional?: boolean
  /** Leave it out of the survey unless this returns true. */
  when?: (answers: SurveyAnswers) => boolean
} & (
  | { /** A number from 0 to 10, with words at both ends. */ kind: "scale"; low: string; high: string }
  | { kind: "stars" }
  | { /** Pick one, or several with `many`. */ kind: "choice"; options: string[]; many?: boolean }
  | { kind: "text"; placeholder?: string }
)

export type SurveyFormProps = {
  title: string
  questions: SurveyQuestion[]
  /** Called with the answers to the questions that were shown. */
  onFinish?: (answers: SurveyAnswers) => void
  /** Shown at the end. */
  thanks?: string
  className?: string
}

const empty = (answer?: SurveyAnswer) => answer === undefined || answer === 0 || (typeof answer !== "number" && answer.length === 0)

export function SurveyForm({ title, questions, onFinish, thanks = "Thank you. Your answers are in.", className }: SurveyFormProps) {
  const [answers, setAnswers] = React.useState<SurveyAnswers>({})
  const [id, setId] = React.useState<string | undefined>(questions[0]?.id)
  const [back, setBack] = React.useState(false)
  const heading = React.useRef<HTMLHeadingElement>(null)
  const shown = questions.filter((question) => !question.when || question.when(answers))
  const at = shown.findIndex((question) => question.id === id)
  const question = shown[at] as SurveyQuestion | undefined
  const answer = question && answers[question.id]
  // 0 is a real answer on a scale, but means "none" for stars.
  const missing = question?.kind === "scale" ? answer === undefined : empty(answer)
  const last = at === shown.length - 1
  const set = (value?: SurveyAnswer) => setAnswers({ ...answers, [question!.id]: value })
  const go = (to: string | undefined, isBack = false) => {
    setBack(isBack)
    setId(to)
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
  }
  const next = () => {
    if (!question || (missing && !question.optional)) return
    if (last) onFinish?.(Object.fromEntries(shown.map((one) => [one.id, answers[one.id]])))
    go(last ? undefined : shown[at + 1].id)
  }
  const choice =
    "relative flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm ring-1 ring-border transition-[background-color,box-shadow] hover:bg-muted/50 has-checked:bg-brand-500/8 has-checked:ring-2 has-checked:ring-brand-500 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
  return (
    <section aria-label={title} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={shown.length}
        aria-valuenow={question ? at : shown.length}
        className="h-1 bg-foreground/8"
      >
        <div
          className="h-full rounded-r-full bg-brand-500 transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${((question ? at : shown.length) / shown.length) * 100}%` }}
        />
      </div>
      {question ? (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            next()
          }}
          className="flex min-h-88 flex-col p-5"
        >
          <p className="flex justify-between gap-3 text-xs text-muted-foreground">
            <span className="truncate font-medium">{title}</span>
            <span className="shrink-0 tabular-nums">
              {at + 1} of {shown.length}
            </span>
          </p>
          <div
            key={question.id}
            className={cn(
              "flex-1 pt-5 transition-[opacity,translate] duration-300 ease-out starting:opacity-0 motion-reduce:transition-none",
              back ? "starting:-translate-x-4" : "starting:translate-x-4"
            )}
          >
            <h3 ref={heading} tabIndex={-1} className="text-lg leading-6 font-semibold tracking-[-0.02em] text-balance outline-none">
              {question.text}
            </h3>
            {question.help && <p className="mt-1 text-pretty text-muted-foreground">{question.help}</p>}
            <div className="mt-5">
              {question.kind === "scale" && (
                <fieldset>
                  <legend className="sr-only">
                    0 is {question.low}, 10 is {question.high}
                  </legend>
                  <div className="grid grid-cols-6 gap-1.5 @container sm:grid-cols-11 sm:gap-1">
                    {Array.from({ length: 11 }, (_, i) => (
                      <label
                        key={i}
                        className={cn(
                          "flex h-10 cursor-pointer items-center justify-center rounded-lg text-sm font-medium tabular-nums ring-1 ring-border transition-[background-color,box-shadow,scale] duration-150 hover:bg-muted active:scale-95 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-reduce:transition-none",
                          typeof answer === "number" && i < answer && "bg-brand-500/12 ring-brand-500/30",
                          answer === i && "bg-brand-600 text-white ring-brand-600 hover:bg-brand-600 dark:bg-brand-500 dark:ring-brand-500"
                        )}
                      >
                        <input type="radio" name={question.id} className="sr-only" checked={answer === i} onChange={() => set(i)} />
                        {i}
                      </label>
                    ))}
                  </div>
                  <p aria-hidden className="mt-2 flex justify-between gap-4 text-xs text-muted-foreground">
                    <span>{question.low}</span>
                    <span className="text-right">{question.high}</span>
                  </p>
                </fieldset>
              )}
              {question.kind === "stars" && (
                <Rating
                  label={question.text}
                  value={typeof answer === "number" ? answer : 0}
                  onValueChange={set}
                  className="origin-left scale-150 pointer-coarse:scale-125"
                />
              )}
              {question.kind === "choice" && (
                <fieldset className="space-y-2">
                  <legend className="sr-only">{question.many ? "Pick any that fit" : "Pick one"}</legend>
                  {question.options.map((option) => {
                    const many = Array.isArray(answer) ? answer : []
                    const on = question.many ? many.includes(option) : answer === option
                    return (
                      <label key={option} className={choice}>
                        <input
                          type={question.many ? "checkbox" : "radio"}
                          name={question.id}
                          className="sr-only"
                          checked={on}
                          onChange={() => set(question.many ? (on ? many.filter((one) => one !== option) : [...many, option]) : option)}
                        />
                        <span
                          aria-hidden
                          className={cn(
                            "flex size-4.5 shrink-0 items-center justify-center transition-colors",
                            question.many ? "rounded-[min(5px,var(--radius,5px))]" : "rounded-full",
                            on ? "bg-brand-600 text-white dark:bg-brand-500" : "ring-1 ring-foreground/25 ring-inset"
                          )}
                        >
                          {on && (question.many ? <Check strokeWidth={3} className="size-3" /> : <span className="size-1.5 rounded-full bg-white" />)}
                        </span>
                        {option}
                      </label>
                    )
                  })}
                </fieldset>
              )}
              {question.kind === "text" && (
                <TextArea
                  label="Your answer"
                  placeholder={question.placeholder}
                  value={typeof answer === "string" ? answer : ""}
                  onValueChange={set}
                  onSubmit={next}
                />
              )}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2">
            {at > 0 && (
              <SwankButton size="lg" variant="ghost" onClick={() => go(shown[at - 1].id, true)}>
                <ArrowLeft /> Back
              </SwankButton>
            )}
            <SwankButton type="submit" size="lg" variant="primary" disabled={missing && !question.optional} className="ml-auto min-w-28">
              {missing && question.optional ? (last ? "Skip and send" : "Skip") : last ? "Send answers" : "Next"}
            </SwankButton>
          </div>
        </form>
      ) : (
        <div className="flex min-h-88 flex-col items-center justify-center p-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_6px_18px_-4px_rgb(5_150_105/0.55)] transition-[scale] duration-500 ease-[cubic-bezier(0.2,1.6,0.4,1)] motion-reduce:transition-none starting:scale-50">
            <Check aria-hidden strokeWidth={2.5} className="size-7" />
          </span>
          <h3 ref={heading} tabIndex={-1} className="mt-4 max-w-64 text-lg leading-6 font-semibold tracking-[-0.02em] text-balance outline-none">
            {thanks}
          </h3>
          <SwankButton variant="ghost" className="mt-3" onClick={() => go(shown.at(-1)?.id, true)}>
            Change an answer
          </SwankButton>
        </div>
      )}
    </section>
  )
}
