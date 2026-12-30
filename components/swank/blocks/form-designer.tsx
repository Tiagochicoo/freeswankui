"use client"

import * as React from "react"
import {
  AlignLeft,
  AtSign,
  CalendarDays,
  Check,
  CopyPlus,
  GripVertical,
  Hash,
  ListChecks,
  Plus,
  
  ToggleRight,
  Trash2,
  Type,
  X,
} from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Checkbox } from "@/components/swank/checkbox"
import { DatePicker } from "@/components/swank/date-picker"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Select } from "@/components/swank/select"
import { Switch } from "@/components/swank/switch"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type FormQuestion = {
  id: string
  type: "text" | "long" | "email" | "number" | "date" | "choice" | "yesno"
  label: string
  hint?: string
  required?: boolean
  /** The answers of a "choice" question. */
  options?: string[]
}
export type FormDesign = { title: string; questions: FormQuestion[] }

export type FormDesignerProps = {
  value: FormDesign
  onValueChange: (value: FormDesign) => void
  /** Called with the answers by question id when someone sends the form in the preview. */
  onTry?: (answers: Record<string, string>) => void
  className?: string
}

const kinds: { type: FormQuestion["type"]; label: string; icon: React.ReactNode; start: string }[] = [
  { type: "text", label: "Short text", icon: <Type />, start: "New question" },
  { type: "long", label: "Long text", icon: <AlignLeft />, start: "Tell us more" },
  { type: "email", label: "Email", icon: <AtSign />, start: "Email" },
  { type: "number", label: "Number", icon: <Hash />, start: "How many?" },
  { type: "date", label: "Date", icon: <CalendarDays />, start: "Which day?" },
  { type: "choice", label: "Choice", icon: <ListChecks />, start: "Pick one" },
  { type: "yesno", label: "Yes or no", icon: <ToggleRight />, start: "Do you agree?" },
]
const kindOf = (type: FormQuestion["type"]) => kinds.find((kind) => kind.type === type)!

/** Draws a design as a working form. Use it on its own to show a saved form. */
export function DesignedForm({
  design,
  onSend,
  className,
}: {
  design: FormDesign
  onSend?: (answers: Record<string, string>) => void
  className?: string
}) {
  const [answers, setAnswers] = React.useState<Record<string, string>>({})
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [sent, setSent] = React.useState(false)
  const form = React.useRef<HTMLFormElement>(null)
  const put = (id: string, answer: string) => {
    setAnswers((old) => ({ ...old, [id]: answer }))
    setErrors(({ [id]: _, ...rest }) => rest)
  }
  if (sent)
    return (
      <div role="status" className={cn("flex flex-col items-center py-14 text-center", className)}>
        <span className="flex size-11 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-700 transition-[scale] duration-500 ease-[cubic-bezier(0.2,1.6,0.4,1)] starting:scale-50 dark:text-emerald-400">
          <Check aria-hidden className="size-5" />
        </span>
        <p className="mt-3 text-sm font-medium">Sent. Thank you!</p>
        <SwankButton
          size="sm"
          className="mt-4"
          onClick={() => {
            setSent(false)
            setAnswers({})
          }}
        >
          Fill it in again
        </SwankButton>
      </div>
    )
  return (
    <form
      ref={form}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const wrong: Record<string, string> = {}
        for (const { id, type, required } of design.questions) {
          const answer = (answers[id] ?? "").trim()
          if (required && (type === "yesno" ? answer !== "yes" : !answer)) wrong[id] = "Please fill this in."
          else if (type === "email" && answer && !/^\S+@\S+\.\S+$/.test(answer)) wrong[id] = "This is not a full email address."
        }
        setErrors(wrong)
        if (Object.keys(wrong).length)
          return void requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus())
        onSend?.(answers)
        setSent(true)
      }}
      className={cn("space-y-4", className)}
    >
      <h3 className="text-lg font-semibold tracking-[-0.02em] text-balance">{design.title || "Untitled form"}</h3>
      {design.questions.map(({ id, type, label, hint, required, options = [] }) => {
        const shared = { label: label || "Untitled question", hint, error: errors[id], required }
        const text = { ...shared, value: answers[id] ?? "", onValueChange: (next: string) => put(id, next) }
        if (type === "long") return <TextArea key={id} {...text} />
        if (type === "choice")
          return (
            <Select
              key={id}
              {...text}
              value={answers[id]}
              options={options.filter(Boolean).map((option) => ({ value: option, label: option }))}
              placeholder="Choose"
            />
          )
        if (type === "date") {
          const [year, month, day] = (answers[id] ?? "").split("-").map(Number)
          return (
            <DatePicker
              key={id}
              {...shared}
              value={day ? new Date(year, month - 1, day) : undefined}
              onValueChange={(date) =>
                put(
                  id,
                  date ? [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-") : ""
                )
              }
            />
          )
        }
        if (type === "yesno")
          return (
            <Checkbox
              key={id}
              label={required ? `${shared.label} *` : shared.label}
              description={hint}
              error={errors[id]}
              checked={answers[id] === "yes"}
              onCheckedChange={(on) => put(id, on ? "yes" : "no")}
            />
          )
        return <TextField key={id} {...text} type={type === "number" ? "number" : type === "email" ? "email" : "text"} />
      })}
      <SwankButton type="submit" variant="primary">
        Send
      </SwankButton>
    </form>
  )
}

/** A sketch of the answer area, for the editing view. */
function Sketch({ question }: { question: FormQuestion }) {
  const line = "h-8 rounded-lg bg-foreground/[0.03] ring-1 ring-border/70 dark:bg-white/4"
  if (question.type === "yesno") return <span className="mt-2 block size-4 rounded-[min(5px,var(--radius,5px))] ring-1 ring-border" />
  if (question.type === "choice")
    return (
      <span className="mt-2 flex flex-wrap gap-1.5">
        {(question.options ?? []).filter(Boolean).map((option, i) => (
          <span key={i} className="rounded-full px-2.5 py-1 text-xs text-muted-foreground ring-1 ring-border/70">
            {option}
          </span>
        ))}
      </span>
    )
  return (
    <span
      className={cn("mt-2 flex items-center justify-end px-2.5 text-muted-foreground/60 [&_svg]:size-3.5", line, question.type === "long" && "h-14")}
    >
      {["date", "number", "email"].includes(question.type) && kindOf(question.type).icon}
    </span>
  )
}

export function FormDesigner({ value, onValueChange, onTry, className }: FormDesignerProps) {
  const [mode, setMode] = React.useState<"Build" | "Try it">("Build")
  const [picked, setPicked] = React.useState<string | undefined>(value.questions[0]?.id)
  const [drag, setDrag] = React.useState<{ id: string; y: number; to: number; tops: number[]; heights: number[] }>()
  const [said, setSaid] = React.useState("")
  const list = React.useRef<HTMLOListElement>(null)
  const settings = React.useRef<HTMLDivElement>(null)
  const start = React.useRef(0)
  const { questions } = value
  const chosen = questions.find((one) => one.id === picked)
  const save = (next: FormQuestion[]) => onValueChange({ ...value, questions: next })
  const edit = (part: Partial<FormQuestion>) => save(questions.map((one) => (one.id === picked ? { ...one, ...part } : one)))
  const add = (type: FormQuestion["type"]) => {
    const made: FormQuestion = {
      id: Math.random().toString(36).slice(2, 9),
      type,
      label: kindOf(type).start,
      ...(type === "choice" && { options: ["First answer", "Second answer"] }),
    }
    const at = chosen ? questions.indexOf(chosen) + 1 : questions.length
    save([...questions.slice(0, at), made, ...questions.slice(at)])
    setPicked(made.id)
    setSaid(`${kindOf(type).label} added`)
    requestAnimationFrame(() => settings.current?.querySelector("input")?.select())
  }
  const move = (id: string, to: number) => {
    const at = questions.findIndex((one) => one.id === id)
    const target = Math.max(0, Math.min(questions.length - 1, to))
    if (at === target) return
    const next = questions.filter((one) => one.id !== id)
    next.splice(target, 0, questions[at])
    save(next)
    setSaid(`${questions[at].label} is now number ${target + 1}`)
  }
  const shift = (i: number) => {
    if (!drag) return 0
    const from = questions.findIndex((one) => one.id === drag.id)
    if (i === from) return drag.y
    const by = drag.heights[from] + 8
    return i > from && i <= drag.to ? -by : i < from && i >= drag.to ? by : 0
  }

  return (
    <section
      aria-label="Form designer"
      className={cn("@container w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <header className="flex items-center gap-3 border-b border-border/70 py-2.5 pr-3 pl-4">
        <input
          aria-label="Form title"
          value={value.title}
          placeholder="Untitled form"
          onChange={(event) => onValueChange({ ...value, title: event.target.value })}
          className="-ml-2 h-8 min-w-0 flex-1 rounded-lg bg-transparent px-2 text-sm font-semibold tracking-[-0.01em] outline-none hover:bg-foreground/4 focus:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:text-base"
        />
        <SegmentedControl label="View" options={["Build", "Try it"] as const} value={mode} onValueChange={setMode} />
      </header>
      {mode === "Try it" ? (
        <div className="bg-muted/35 p-5 @lg:p-8">
          <DesignedForm
            key={JSON.stringify(questions)}
            design={value}
            onSend={onTry}
            className="mx-auto max-w-md rounded-2xl bg-card p-6 shadow-xs ring-1 ring-border/70"
          />
        </div>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] @2xl:grid-cols-[148px_minmax(0,1fr)_232px]">
          <div className="border-border/70 p-3 max-@2xl:border-b @2xl:border-r">
            <h3 className="px-1.5 pb-1.5 text-[11px] text-muted-foreground">Add a question</h3>
            <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] @2xl:flex-col">
              {kinds.map((kind) => (
                <button
                  key={kind.type}
                  type="button"
                  onClick={() => add(kind.type)}
                  className="group/kind flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-2 text-left transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset pointer-coarse:h-10 max-@2xl:ring-1 max-@2xl:ring-border/70 max-@2xl:ring-inset [&_svg]:size-3.5 [&_svg]:text-muted-foreground"
                >
                  {kind.icon}
                  {kind.label}
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0 bg-muted/35 p-4">
            <ol ref={list} aria-label="Questions" className="relative space-y-2">
              {questions.map((question, i) => {
                const held = drag?.id === question.id
                return (
                  <li
                    key={question.id}
                    style={drag ? { transform: `translateY(${shift(i)}px)` } : undefined}
                    className={cn(
                      "group/question relative flex rounded-xl bg-card ring-1 ring-border/70 hover:ring-border",
                      question.id === picked && "ring-2 ring-brand-600 hover:ring-brand-600 dark:ring-brand-500 dark:hover:ring-brand-500",
                      drag && !held && "transition-transform duration-200 motion-reduce:transition-none",
                      held && "z-10 shadow-xl"
                    )}
                  >
                    <button
                      type="button"
                      aria-label={`Move "${question.label}". Use the up and down arrow keys.`}
                      onPointerDown={(event) => {
                        if (event.button) return
                        const rows = [...list.current!.children] as HTMLElement[]
                        event.currentTarget.setPointerCapture(event.pointerId)
                        start.current = event.clientY
                        setDrag({
                          id: question.id,
                          y: 0,
                          to: i,
                          tops: rows.map((row) => row.offsetTop),
                          heights: rows.map((row) => row.offsetHeight),
                        })
                      }}
                      onPointerMove={(event) => {
                        if (!drag || !held) return
                        const y = event.clientY - start.current
                        const middle = drag.tops[i] + drag.heights[i] / 2 + y
                        setDrag({
                          ...drag,
                          y,
                          to: Math.max(
                            0,
                            drag.tops.findLastIndex((top) => middle > top)
                          ),
                        })
                      }}
                      onPointerUp={() => {
                        if (drag) move(drag.id, drag.to)
                        setDrag(undefined)
                      }}
                      onPointerCancel={() => setDrag(undefined)}
                      onKeyDown={(event) => {
                        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
                        event.preventDefault()
                        move(question.id, i + (event.key === "ArrowUp" ? -1 : 1))
                      }}
                      className={cn(
                        "flex w-7 shrink-0 touch-none items-center justify-center rounded-l-xl text-muted-foreground/50 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                        held ? "cursor-grabbing" : "cursor-grab"
                      )}
                    >
                      <GripVertical aria-hidden className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-pressed={question.id === picked}
                      onClick={() => setPicked(question.id)}
                      className="min-w-0 flex-1 cursor-pointer rounded-r-xl py-3 pr-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="block font-medium">
                        {question.label || <span className="text-muted-foreground">Untitled question</span>}
                        {question.required && (
                          <span aria-label="required" className="ml-0.5 text-red-700 dark:text-red-400">
                            *
                          </span>
                        )}
                      </span>
                      {question.hint && <span className="mt-0.5 block text-xs text-muted-foreground">{question.hint}</span>}
                      <Sketch question={question} />
                    </button>
                  </li>
                )
              })}
            </ol>
            {!questions.length && (
              <p className="rounded-xl border border-dashed border-border px-4 py-12 text-center text-muted-foreground">Add your first question.</p>
            )}
          </div>
          <div ref={settings} className="border-border/70 p-4 max-@2xl:border-t @2xl:border-l">
            {chosen ? (
              <div key={chosen.id} className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground [&>svg]:size-3.5">
                  {kindOf(chosen.type).icon}
                  <span className="flex-1">{kindOf(chosen.type).label}</span>
                  <SwankButton
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Copy this question"
                    onClick={() => {
                      const twin = { ...chosen, id: Math.random().toString(36).slice(2, 9) }
                      save(questions.flatMap((one) => (one === chosen ? [one, twin] : [one])))
                      setPicked(twin.id)
                    }}
                  >
                    <CopyPlus />
                  </SwankButton>
                  <SwankButton
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Delete this question"
                    onClick={() => {
                      const at = questions.indexOf(chosen)
                      save(questions.filter((one) => one !== chosen))
                      setPicked((questions[at + 1] ?? questions[at - 1])?.id)
                      setSaid(`${chosen.label} deleted`)
                    }}
                  >
                    <Trash2 />
                  </SwankButton>
                </div>
                <TextField label="Question" value={chosen.label} onValueChange={(label) => edit({ label })} />
                <TextField label="Help text" optional value={chosen.hint ?? ""} onValueChange={(hint) => edit({ hint: hint || undefined })} />
                {chosen.type === "choice" && (
                  <fieldset>
                    <legend className="mb-1.5 font-medium">Answers</legend>
                    <div className="space-y-1.5">
                      {(chosen.options ?? []).map((option, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <input
                            aria-label={`Answer ${i + 1}`}
                            value={option}
                            onChange={(event) => edit({ options: chosen.options!.map((one, j) => (j === i ? event.target.value : one)) })}
                            className="h-8 min-w-0 flex-1 rounded-lg bg-background px-2.5 ring-1 ring-border outline-3 outline-transparent focus:ring-foreground/45 focus:outline-ring/30 pointer-coarse:text-base dark:bg-input/30"
                          />
                          <SwankButton
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Delete answer ${i + 1}`}
                            disabled={chosen.options!.length < 2}
                            onClick={() => edit({ options: chosen.options!.filter((_, j) => j !== i) })}
                          >
                            <X />
                          </SwankButton>
                        </div>
                      ))}
                      <SwankButton
                        variant="ghost"
                        size="sm"
                        onClick={() => edit({ options: [...(chosen.options ?? []), `Answer ${(chosen.options?.length ?? 0) + 1}`] })}
                      >
                        <Plus /> Answer
                      </SwankButton>
                    </div>
                  </fieldset>
                )}
                <Switch row label="Must be filled in" checked={Boolean(chosen.required)} onCheckedChange={(required) => edit({ required })} />
              </div>
            ) : (
              <p className="py-8 text-center text-muted-foreground">Pick a question to change it.</p>
            )}
          </div>
        </div>
      )}
      <span role="status" className="sr-only">
        {said}
      </span>
    </section>
  )
}
