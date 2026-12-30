"use client"

import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { Select } from "@/components/swank/select"
import { Switch } from "@/components/swank/switch"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type ServiceSettings = { enabled: boolean; apiKey: string; site: string; zone: string }

export function IntegrationSettings({
  name,
  icon,
  value,
  onSave,
  zones = ["UTC", "Lisbon", "New York", "Tokyo"],
  className,
}: {
  name: string
  icon: React.ReactNode
  /** The saved settings. */ value: ServiceSettings
  onSave: (value: ServiceSettings) => void
  zones?: string[]
  className?: string
}) {
  const [draft, setDraft] = React.useState(value)
  const set = (change: Partial<ServiceSettings>) => setDraft({ ...draft, ...change })
  const dirty = (Object.keys(value) as (keyof ServiceSettings)[]).some((key) => draft[key] !== value[key])
  const wrong = /^[\w-]+(\.[\w-]+)+$/.test(draft.site) ? undefined : "Enter an address such as shop.example."
  return (
    <section className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <header className="flex items-center gap-3 p-4">
        <span aria-hidden className="flex size-9 items-center justify-center rounded-xl bg-muted [&_svg]:size-4.5">
          {icon}
        </span>
        <div className="flex-1">
          <h3 className="font-medium">{name}</h3>
          <p className="text-muted-foreground">{draft.enabled ? "Connected" : "Turned off"}</p>
        </div>
        <Switch aria-label={`Use ${name}`} checked={draft.enabled} onCheckedChange={(enabled) => set({ enabled })} />
      </header>
      <fieldset disabled={!draft.enabled} className="space-y-4 border-t border-border/70 p-4 disabled:opacity-50">
        <TextField label="API key" type="password" value={draft.apiKey} onValueChange={(apiKey) => set({ apiKey })} copyable />
        <TextField label="Site address" prefix="https://" value={draft.site} onValueChange={(site) => set({ site })} error={wrong} />
        <Select
          label="Time zone"
          value={draft.zone}
          onValueChange={(zone) => set({ zone })}
          options={zones.map((zone) => ({ value: zone, label: zone }))}
        />
      </fieldset>
      <footer
        className={cn(
          "flex items-center justify-between border-t border-border/70 bg-muted/40 px-4 py-2.5 transition-opacity",
          !dirty && "opacity-60"
        )}
      >
        <span role="status" className="text-muted-foreground">
          {dirty ? "You have unsaved changes" : "All changes saved"}
        </span>
        <span className="flex gap-2">
          <SwankButton size="sm" variant="ghost" disabled={!dirty} onClick={() => setDraft(value)}>
            Reset
          </SwankButton>
          <SwankButton size="sm" variant="primary" disabled={!dirty || Boolean(wrong)} onClick={() => onSave(draft)}>
            Save
          </SwankButton>
        </span>
      </footer>
    </section>
  )
}
