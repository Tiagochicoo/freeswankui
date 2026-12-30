"use client"

import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { CoverArt, coverPalettes, type CoverScene } from "@/components/swank/cover-art"
import { Spinner } from "@/components/swank/spinner"
import { Switch } from "@/components/swank/switch"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type ProfileValues = { name: string; handle: string; about: string; scene: CoverScene; palette: keyof typeof coverPalettes; open: boolean }

export function ProfileSettings({
  initial,
  site,
  onSave,
  className,
}: {
  initial: ProfileValues
  /** Shown in front of the handle. */ site: string
  onSave?: (values: ProfileValues) => Promise<void> | void
  className?: string
}) {
  const [saved, setSaved] = React.useState(initial)
  const [form, setForm] = React.useState(initial)
  const [busy, setBusy] = React.useState(false)
  const id = React.useId()
  const dirty = JSON.stringify(saved) !== JSON.stringify(form)
  const badHandle = !/^[a-z0-9-]{2,24}$/.test(form.handle)
  const covers: [CoverScene, keyof typeof coverPalettes, string][] = [
    ["hills", "dawn", "Hills at dawn"],
    ["sea", "tide", "Sea"],
    ["arches", "clay", "Arches"],
    ["orbits", "night", "Orbits at night"],
    ["tiles", "moss", "Tiles"],
    ["dunes", "slate", "Dunes"],
  ]
  return (
    <section className={cn("mx-auto w-full max-w-5xl px-5 py-12 text-sm", className)}>
      <h2 className="text-2xl font-semibold tracking-[-0.03em]">Your profile</h2>
      <p className="mt-1 text-muted-foreground">This is what others see when they open your page.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_300px]">
        <form
          id={id}
          className="space-y-6"
          onSubmit={async (event) => {
            event.preventDefault()
            if (badHandle || !form.name.trim()) return
            setBusy(true)
            await onSave?.(form)
            setSaved(form)
            setBusy(false)
          }}
        >
          <fieldset>
            <legend className="mb-2.5 font-medium">Cover</legend>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {covers.map(([scene, palette, label]) => (
                <label
                  key={scene}
                  className="relative aspect-4/3 cursor-pointer overflow-hidden rounded-xl ring-offset-2 ring-offset-background transition-shadow has-checked:ring-2 has-checked:ring-brand-600 has-focus-visible:ring-2 has-focus-visible:ring-ring dark:has-checked:ring-brand-500"
                >
                  <input
                    type="radio"
                    name={`${id}-cover`}
                    aria-label={label}
                    className="sr-only"
                    checked={form.scene === scene}
                    onChange={() => setForm({ ...form, scene, palette })}
                  />
                  <CoverArt scene={scene} palette={palette} className="size-full" />
                </label>
              ))}
            </div>
          </fieldset>
          <TextField
            label="Name"
            value={form.name}
            error={form.name.trim() ? undefined : "A name is needed"}
            onValueChange={(name) => setForm({ ...form, name })}
          />
          <TextField
            label="Handle"
            prefix={site}
            value={form.handle}
            error={badHandle ? "Small letters, numbers and dashes, 2 to 24" : undefined}
            onValueChange={(handle) => setForm({ ...form, handle: handle.toLowerCase() })}
          />
          <TextArea label="About" rows={3} maxLength={140} value={form.about} onValueChange={(about) => setForm({ ...form, about })} />
          <Switch
            row
            label="Open to work"
            description="Adds a green badge to your page"
            checked={form.open}
            onCheckedChange={(open) => setForm({ ...form, open })}
          />
        </form>
        <div className="self-start max-md:order-first md:sticky md:top-6">
          <p className="mb-2.5 text-[13px] text-muted-foreground">Preview</p>
          <article className="overflow-hidden rounded-3xl bg-card shadow-lg ring-1 shadow-black/5 ring-border/70">
            <CoverArt scene={form.scene} palette={form.palette} className="h-28 w-full" />
            <div className="p-5 pt-0">
              <SwankAvatar name={form.name || "?"} className="-mt-8 size-16 text-lg ring-4 ring-card" />
              <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold tracking-[-0.02em]">
                <span className="truncate">{form.name || "Your name"}</span>
                {form.open && <Badge tone="green">Open to work</Badge>}
              </h3>
              <p className="truncate text-[13px] text-muted-foreground">
                {site}
                {form.handle}
              </p>
              <p className="mt-3 leading-6 break-words">{form.about || <span className="text-muted-foreground">Nothing written yet</span>}</p>
            </div>
          </article>
        </div>
      </div>
      <div className="sticky bottom-4 z-10 mt-6 h-13">
        {dirty && (
          <div
            role="status"
            className="flex h-13 items-center gap-2 rounded-2xl bg-foreground pr-2 pl-5 text-background shadow-xl transition-[translate,opacity] duration-300 starting:translate-y-4 starting:opacity-0"
          >
            <span className="flex-1 truncate">You have unsaved changes</span>
            <button
              type="button"
              onClick={() => setForm(saved)}
              className="h-9 rounded-xl px-3.5 font-medium opacity-80 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
            >
              Undo
            </button>
            <button
              type="submit"
              form={id}
              disabled={busy || badHandle || !form.name.trim()}
              className="flex h-9 items-center gap-2 rounded-xl bg-background px-4 font-medium text-foreground transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
            >
              {busy && <Spinner />}Save
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
