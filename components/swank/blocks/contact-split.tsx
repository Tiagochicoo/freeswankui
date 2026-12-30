"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SectionHeading } from "@/components/swank/section-heading"
import { cn } from "@/lib/utils"

export type ContactValues = { name: string; email: string; topic: string; message: string }

export function ContactSplit({
  title,
  text,
  topics,
  places,
  art,
  onSubmit,
  className,
}: {
  title: string
  text: string
  topics: string[]
  places: { icon: React.ReactNode; title: string; text: string; href?: string }[]
  art?: React.ReactNode
  onSubmit?: (values: ContactValues) => void | Promise<void>
  className?: string
}) {
  const [values, setValues] = React.useState<ContactValues>({ name: "", email: "", topic: topics[0], message: "" })
  const [tried, setTried] = React.useState(false)
  const [state, setState] = React.useState<"open" | "sending" | "sent">("open")
  const errors = {
    name: values.name.trim() ? undefined : "Tell us who you are",
    email: /^\S+@\S+\.\S+$/.test(values.email) ? undefined : "We need an address to answer",
    message: values.message.trim().length > 9 ? undefined : "A few more words, please",
  }
  const field =
    "w-full rounded-xl bg-background px-3.5 text-sm ring-1 ring-border transition-shadow outline-none focus:ring-2 focus:ring-ring aria-invalid:ring-red-500 dark:bg-input/30"
  const line = (
    key: "name" | "email" | "message",
    label: string,
    control: (props: {
      id: string
      "aria-invalid": boolean
      "aria-describedby": string
      value: string
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
    }) => React.ReactNode
  ) => {
    const bad = tried && errors[key]
    return (
      <div>
        <label htmlFor={`contact-${key}`} className="mb-1.5 block text-sm font-medium">
          {label}
        </label>
        {control({
          id: `contact-${key}`,
          "aria-invalid": !!bad,
          "aria-describedby": `contact-${key}-error`,
          value: values[key],
          onChange: (event) => setValues({ ...values, [key]: event.target.value }),
        })}
        <p id={`contact-${key}-error`} className="mt-1 min-h-5 text-[13px] text-red-700 dark:text-red-400">
          {bad}
        </p>
      </div>
    )
  }
  const send = async (event: React.FormEvent) => {
    event.preventDefault()
    setTried(true)
    if (Object.values(errors).some(Boolean)) return
    setState("sending")
    await onSubmit?.(values)
    setState("sent")
  }
  return (
    <section className={cn("mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:gap-14", className)}>
      <div className="flex flex-col">
        <SectionHeading align="left" title={title}>
          {text}
        </SectionHeading>
        <ul className="mt-8 space-y-5">
          {places.map((place) => (
            <li key={place.title} className="flex gap-3.5 text-sm">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted [&_svg]:size-4.5">{place.icon}</span>
              <span className="leading-5.5">
                <span className="block font-medium">{place.title}</span>
                {place.href ? (
                  <a href={place.href} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                    {place.text}
                  </a>
                ) : (
                  <span className="text-muted-foreground">{place.text}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        {art && <div className="mt-8 min-h-40 flex-1 overflow-hidden rounded-3xl">{art}</div>}
      </div>
      <div className="rounded-3xl bg-card p-6 shadow-xs ring-1 ring-border/70 sm:p-7">
        {state === "sent" ? (
          <div
            role="status"
            className="flex h-full min-h-80 flex-col items-center justify-center text-center transition-opacity duration-500 starting:opacity-0"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Check aria-hidden className="size-6" />
            </span>
            <p className="mt-4 text-lg font-semibold">On its way, {values.name.split(" ")[0]}</p>
            <p className="mt-1 text-sm text-muted-foreground">You will hear from us at {values.email}.</p>
            <SwankButton
              className="mt-5"
              onClick={() => {
                setValues({ ...values, message: "" })
                setTried(false)
                setState("open")
              }}
            >
              Write another
            </SwankButton>
          </div>
        ) : (
          <form noValidate onSubmit={send} className="space-y-3">
            <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
              {line("name", "Name", (props) => (
                <input autoComplete="name" className={cn(field, "h-10")} {...props} />
              ))}
              {line("email", "Email", (props) => (
                <input type="email" autoComplete="email" className={cn(field, "h-10")} {...props} />
              ))}
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">What is it about?</legend>
              <div className="flex flex-wrap gap-2 pb-3">
                {topics.map((topic) => (
                  <label
                    key={topic}
                    className="flex h-8 cursor-pointer items-center rounded-full px-3.5 text-[13px] ring-1 ring-border transition-colors has-checked:bg-foreground has-checked:text-background has-checked:ring-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
                  >
                    <input
                      type="radio"
                      name="topic"
                      className="sr-only"
                      checked={values.topic === topic}
                      onChange={() => setValues({ ...values, topic })}
                    />
                    {topic}
                  </label>
                ))}
              </div>
            </fieldset>
            {line("message", "Message", (props) => (
              <textarea rows={5} className={cn(field, "resize-none py-2.5 leading-6")} {...props} />
            ))}
            <SwankButton type="submit" size="lg" variant="primary" loading={state === "sending"} className="w-full">
              Send
            </SwankButton>
          </form>
        )}
      </div>
    </section>
  )
}
