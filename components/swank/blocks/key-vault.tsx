"use client"

import * as React from "react"
import { Check, Copy, KeyRound, Plus, Trash2 } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type VaultKey = { id: string; name: string; tail: string; scopes: string[]; used?: string; made: string }

export function KeyVault({
  keys,
  onKeysChange,
  scopes,
  create,
  className,
}: {
  keys: VaultKey[]
  onKeysChange: (keys: VaultKey[]) => void
  scopes: string[]
  /** Make the secret on your server and return it once. */ create: (name: string, scopes: string[]) => Promise<string>
  className?: string
}) {
  const [making, setMaking] = React.useState(false)
  const [name, setName] = React.useState("")
  const [picked, setPicked] = React.useState([scopes[0]])
  const [busy, setBusy] = React.useState(false)
  const [secret, setSecret] = React.useState("")
  const [copied, setCopied] = React.useState(false)
  const [removing, setRemoving] = React.useState<string>()
  const [typed, setTyped] = React.useState("")
  const make = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !picked.length) return
    setBusy(true)
    const value = await create(name, picked)
    setSecret(value)
    onKeysChange([{ id: value.slice(-10), name: name.trim(), tail: value.slice(-4), scopes: picked, made: "just now" }, ...keys])
    setBusy(false)
    setMaking(false)
    setName("")
  }
  return (
    <section className={cn("mx-auto w-full max-w-4xl px-5 py-12 text-sm", className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">API keys</h2>
          <p className="mt-1 text-muted-foreground">Give every program its own key, so you can switch off one at a time.</p>
        </div>
        <SwankButton
          variant="primary"
          aria-expanded={making}
          onClick={() => {
            setMaking(!making)
            setSecret("")
          }}
        >
          <Plus />
          New key
        </SwankButton>
      </div>
      <Collapse open={making}>
        <form onSubmit={make} className="mt-6 rounded-3xl bg-muted/50 p-5">
          <TextField label="What is it for?" placeholder="Night backup" value={name} onValueChange={setName} />
          <fieldset className="mt-4">
            <legend className="mb-2 font-medium">It may</legend>
            <div className="flex flex-wrap gap-2">
              {scopes.map((scope) => (
                <label
                  key={scope}
                  className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-background px-3 text-[13px] ring-1 ring-border transition-colors has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-ring"
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={picked.includes(scope)}
                    onChange={(event) => setPicked(event.target.checked ? [...picked, scope] : picked.filter((item) => item !== scope))}
                  />
                  {picked.includes(scope) && <Check aria-hidden className="size-3.5" />}
                  {scope}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-5 flex justify-end gap-2">
            <SwankButton variant="ghost" onClick={() => setMaking(false)}>
              Cancel
            </SwankButton>
            <SwankButton type="submit" variant="primary" loading={busy} disabled={!name.trim() || !picked.length}>
              Create key
            </SwankButton>
          </div>
        </form>
      </Collapse>
      <Collapse open={!!secret}>
        <div className="mt-6 rounded-3xl p-5 ring-2 ring-brand-600 dark:ring-brand-500">
          <p className="font-medium">Copy it now. We will not show it again.</p>
          <div className="mt-3 flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate rounded-xl bg-muted px-3.5 py-2.5 font-mono text-[13px]">{secret}</code>
            <SwankButton
              className="h-10"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(secret)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1600)
                } catch {
                  setCopied(false)
                }
              }}
            >
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Copy"}
            </SwankButton>
          </div>
          <SwankButton variant="ghost" size="sm" className="mt-2 -ml-2" onClick={() => setSecret("")}>
            I have stored it
          </SwankButton>
        </div>
      </Collapse>
      <ul className="mt-6 divide-y divide-border/70 rounded-3xl bg-card px-5 shadow-xs ring-1 ring-border/70">
        {keys.map((key) => (
          <li key={key.id} className="py-4 transition-opacity duration-400 starting:opacity-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <KeyRound aria-hidden className="size-4.5 text-muted-foreground" />
              <div className="min-w-0 flex-1 basis-40">
                <p className="truncate font-medium">{key.name}</p>
                <p className="text-[13px] text-muted-foreground">
                  <span className="font-mono">…{key.tail}</span>, made {key.made}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 max-sm:order-last max-sm:w-full max-sm:pl-8.5">
                {key.scopes.map((scope) => (
                  <Badge key={scope}>{scope}</Badge>
                ))}
              </div>
              <span
                className={cn("w-32 text-right text-[13px] max-sm:hidden", key.used ? "text-muted-foreground" : "text-amber-800 dark:text-amber-400")}
              >
                {key.used ? `Used ${key.used}` : "Never used"}
              </span>
              <IconButton
                label={`Remove ${key.name}`}
                aria-expanded={removing === key.id}
                onClick={() => {
                  setRemoving(removing === key.id ? undefined : key.id)
                  setTyped("")
                }}
              >
                <Trash2 />
              </IconButton>
            </div>
            <Collapse open={removing === key.id}>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  if (typed === key.name) {
                    onKeysChange(keys.filter((item) => item !== key))
                    setRemoving(undefined)
                  }
                }}
                className="mt-3 flex flex-wrap items-end gap-2 rounded-2xl bg-red-500/8 p-3.5"
              >
                <label className="flex-1 basis-52">
                  <span className="mb-1.5 block text-[13px]">
                    Programs using it stop at once. Type <b>{key.name}</b> to go on.
                  </span>
                  <input
                    value={typed}
                    onChange={(event) => setTyped(event.target.value)}
                    className="h-9 w-full rounded-xl bg-background px-3 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring"
                  />
                </label>
                <SwankButton type="submit" variant="danger" className="h-9" disabled={typed !== key.name}>
                  Remove key
                </SwankButton>
              </form>
            </Collapse>
          </li>
        ))}
        {keys.length === 0 && <li className="py-12 text-center text-muted-foreground">No keys yet</li>}
      </ul>
    </section>
  )
}
