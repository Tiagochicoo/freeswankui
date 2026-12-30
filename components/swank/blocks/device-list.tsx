"use client"

import * as React from "react"
import { Laptop, LogOut, ShieldCheck, Smartphone, Tablet } from "lucide-react"

import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type SignedDevice = {
  id: string
  name: string
  kind: "laptop" | "phone" | "tablet"
  app: string
  place: string
  seen: string
  here?: boolean
  odd?: boolean
}

export function DeviceList({
  devices,
  onDevicesChange,
  className,
}: {
  devices: SignedDevice[]
  onDevicesChange: (devices: SignedDevice[]) => void
  className?: string
}) {
  const [sure, setSure] = React.useState(false)
  const others = devices.filter((device) => !device.here)
  const icons = { laptop: Laptop, phone: Smartphone, tablet: Tablet }
  const known = (id: string) => onDevicesChange(devices.map((device) => (device.id === id ? { ...device, odd: false } : device)))
  return (
    <section className={cn("mx-auto w-full max-w-3xl px-5 py-12 text-sm", className)}>
      <h2 className="text-2xl font-semibold tracking-[-0.03em]">Where you are signed in</h2>
      <p className="mt-1 text-muted-foreground">Sign out anything you do not recognise, then change your password.</p>
      <ul className="mt-6 space-y-3">
        {devices
          .toSorted((a, b) => Number(!!b.here) - Number(!!a.here) || Number(!!b.odd) - Number(!!a.odd))
          .map((device) => {
            const Icon = icons[device.kind]
            return (
              <li
                key={device.id}
                className={cn(
                  "rounded-3xl bg-card p-4 ring-1 transition-[opacity,box-shadow] duration-400 starting:opacity-0",
                  device.odd ? "ring-amber-500/60" : "shadow-xs ring-border/70"
                )}
              >
                <div className="flex items-center gap-4">
                  <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", device.odd ? tones.amber.soft : "bg-muted")}>
                    <Icon aria-hidden className="size-5.5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-medium">
                      <span className="truncate">{device.name}</span>
                      {device.here && <Badge tone="green">This one</Badge>}
                    </p>
                    <p className="truncate text-[13px] text-muted-foreground">
                      {device.app} in {device.place}, {device.seen}
                    </p>
                  </div>
                  {!device.here && !device.odd && (
                    <SwankButton size="sm" onClick={() => onDevicesChange(devices.filter((item) => item !== device))}>
                      Sign out
                    </SwankButton>
                  )}
                </div>
                {device.odd && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-border/70 pt-3.5">
                    <p className="flex-1 basis-full sm:basis-40">We have not seen this device before. Was it you?</p>
                    <SwankButton size="sm" onClick={() => known(device.id)}>
                      Yes, that was me
                    </SwankButton>
                    <SwankButton size="sm" variant="danger" onClick={() => onDevicesChange(devices.filter((item) => item !== device))}>
                      No, sign it out
                    </SwankButton>
                  </div>
                )}
              </li>
            )
          })}
      </ul>
      {others.length > 0 ? (
        <div className="mt-5 flex min-h-9 flex-wrap items-center gap-2">
          {sure ? (
            <>
              <p className="mr-1">
                Sign out {others.length} {others.length === 1 ? "device" : "devices"}?
              </p>
              <SwankButton
                variant="danger"
                onClick={() => {
                  onDevicesChange(devices.filter((device) => device.here))
                  setSure(false)
                }}
              >
                Sign them out
              </SwankButton>
              <SwankButton variant="ghost" onClick={() => setSure(false)}>
                Keep them
              </SwankButton>
            </>
          ) : (
            <SwankButton onClick={() => setSure(true)}>
              <LogOut />
              Sign out everywhere else
            </SwankButton>
          )}
        </div>
      ) : (
        <p role="status" className="mt-5 flex items-center gap-2 text-muted-foreground">
          <ShieldCheck aria-hidden className="size-4 text-emerald-600 dark:text-emerald-400" />
          Only this device is signed in
        </p>
      )}
    </section>
  )
}
