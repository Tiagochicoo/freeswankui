"use client"

import * as React from "react"
import { Check, Lock, Moon } from "lucide-react"

import { Collapse } from "@/components/swank/collapse"
import { MenuSelect } from "@/components/swank/menu-select"
import { Switch } from "@/components/swank/switch"
import { cn } from "@/lib/utils"

export type AlertTopic = { id: string; label: string; text?: string; group: string; /** Cannot be switched off. */ always?: boolean }

export function AlertPreferences({
  topics,
  channels,
  value,
  onValueChange,
  quiet,
  onQuietChange,
  className,
}: {
  topics: AlertTopic[]
  channels: { id: string; label: string; icon: React.ReactNode }[]
  /** Pairs such as "reply:mail". */ value: string[]
  onValueChange: (value: string[]) => void
  quiet: { on: boolean; from: number; to: number }
  onQuietChange: (quiet: { on: boolean; from: number; to: number }) => void
  className?: string
}) {
  const open = topics.filter((topic) => !topic.always)
  const toggle = (keys: string[]) => {
    const all = keys.every((key) => value.includes(key))
    onValueChange(all ? value.filter((key) => !keys.includes(key)) : [...new Set([...value, ...keys])])
  }
  const hour = (at: number) => `${String(at).padStart(2, "0")}:00`
  const asleep = (at: number) => (quiet.from < quiet.to ? at >= quiet.from && at < quiet.to : at >= quiet.from || at < quiet.to)
  const hours = Array.from({ length: 24 }, (_, i) => hour(i))
  return (
    <section className={cn("mx-auto w-full max-w-3xl px-5 py-12 text-sm", className)}>
      <h2 className="text-2xl font-semibold tracking-[-0.03em]">When should we reach you?</h2>
      <div className="mt-6 overflow-hidden rounded-3xl bg-card shadow-xs ring-1 ring-border/70">
        <table className="w-full table-fixed">
          <thead>
            <tr className="border-b border-border/70">
              <td className="w-1/2 sm:w-3/5" />
              {channels.map((channel) => {
                const keys = open.map((topic) => `${topic.id}:${channel.id}`)
                const all = keys.every((key) => value.includes(key))
                return (
                  <th key={channel.id} scope="col" className="p-0 font-normal">
                    <button
                      type="button"
                      aria-label={`${channel.label}: switch ${all ? "off" : "on"} for everything`}
                      onClick={() => toggle(keys)}
                      className="flex w-full flex-col items-center gap-1.5 py-3.5 text-[13px] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset [&_svg]:size-4.5"
                    >
                      {channel.icon}
                      {channel.label}
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          {[...new Set(topics.map((topic) => topic.group))].map((group) => (
            <tbody key={group}>
              <tr>
                <th scope="rowgroup" colSpan={channels.length + 1} className="px-5 pt-5 pb-1 text-left text-[13px] font-medium text-muted-foreground">
                  {group}
                </th>
              </tr>
              {topics
                .filter((topic) => topic.group === group)
                .map((topic) => (
                  <tr key={topic.id} className="group/row">
                    <th scope="row" className="py-2.5 pr-2 pl-5 text-left font-normal">
                      <span className="block font-medium">{topic.label}</span>
                      {topic.text && <span className="block text-[13px] text-muted-foreground max-sm:hidden">{topic.text}</span>}
                    </th>
                    {channels.map((channel) => {
                      const key = `${topic.id}:${channel.id}`
                      const on = topic.always || value.includes(key)
                      return (
                        <td key={channel.id} className="text-center">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={on}
                            aria-label={`${topic.label} by ${channel.label}`}
                            disabled={topic.always}
                            title={topic.always ? "Always sent" : undefined}
                            onClick={() => toggle([key])}
                            className={cn(
                              "inline-flex size-9 items-center justify-center rounded-full transition-[background-color,color,scale] outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-92",
                              topic.always
                                ? "text-muted-foreground"
                                : on
                                  ? "bg-brand-600 text-white dark:bg-brand-500"
                                  : "bg-muted text-transparent hover:text-muted-foreground"
                            )}
                          >
                            {topic.always ? <Lock aria-hidden className="size-4" /> : <Check aria-hidden className="size-4.5" strokeWidth={2.5} />}
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                ))}
            </tbody>
          ))}
        </table>
        <div className="mt-3 border-t border-border/70 p-5">
          <Switch
            row
            label="Quiet hours"
            description="Nothing makes a sound. It waits for you until morning."
            checked={quiet.on}
            onCheckedChange={(on) => onQuietChange({ ...quiet, on })}
          />
          <Collapse open={quiet.on}>
            <div className="pt-5">
              <div aria-hidden className="flex h-9 gap-0.5">
                {hours.map((label, i) => (
                  <span
                    key={label}
                    className={cn(
                      "flex-1 rounded-sm transition-colors duration-300",
                      asleep(i) ? "bg-indigo-600 dark:bg-indigo-500" : "bg-amber-300/70 dark:bg-amber-300/30"
                    )}
                  />
                ))}
              </div>
              <div aria-hidden className="mt-1.5 flex justify-between text-[11px] text-muted-foreground tabular-nums">
                <span>00</span>
                <span>06</span>
                <span>12</span>
                <span>18</span>
                <span>24</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <Moon aria-hidden className="size-4 text-muted-foreground" />
                From
                <MenuSelect
                  label="Quiet from"
                  options={hours}
                  value={hour(quiet.from)}
                  onValueChange={(next) => onQuietChange({ ...quiet, from: parseInt(next) })}
                />
                to
                <MenuSelect
                  label="Quiet until"
                  options={hours}
                  value={hour(quiet.to)}
                  onValueChange={(next) => onQuietChange({ ...quiet, to: parseInt(next) })}
                />
              </div>
            </div>
          </Collapse>
        </div>
      </div>
    </section>
  )
}
