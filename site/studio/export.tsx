import * as React from "react"
import { Check, Copy, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Switch } from "@/components/swank/switch"
import { CodeBlock } from "../code"
import { Tabs } from "../shell"
import { addCommand, managers, repo, useCopy, type Manager } from "../ui"
import { importsFor, packagesFor, presetOf, toPaste, toRegistryItem, type Theme } from "./theme.ts"

const adders: Record<Manager, string> = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" }

/** One command. "--yes" skips a warning about replacing the current theme, which is the point here. A starting theme is in the registry. Any other theme travels inside the command itself, so there is no server to ask. */
function commandFor(theme: Theme, fonts: boolean, manager: Manager) {
  const preset = fonts && presetOf(theme)
  if (preset) return addCommand(`--yes ${repo}/theme-${preset.id}`, manager)
  return addCommand(`--yes "data:application/json;base64,${btoa(JSON.stringify(toRegistryItem(theme, { name: "my-theme" }, fonts)))}"`, manager)
}

export function ExportDialog({ theme, name, ref }: { theme: Theme; name: string; ref: React.RefObject<HTMLDialogElement | null> }) {
  const [way, setWay] = React.useState<"Command" | "CSS">("Command")
  const [manager, setManager] = React.useState<Manager>("npm")
  const [fonts, setFonts] = React.useState(true)
  const [copied, copy] = useCopy()
  const command = commandFor(theme, fonts, manager)
  const long = command.length > 200
  return (
    <dialog
      ref={ref}
      aria-labelledby="export-title"
      onClick={(event) => event.target === ref.current && ref.current?.close()}
      className="m-auto max-h-[min(46rem,calc(100dvh-2rem))] w-[min(40rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl bg-popover text-popover-foreground shadow-2xl ring-1 ring-border backdrop:bg-black/40"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="export-title" className="text-xl font-semibold tracking-[-0.02em]">Use {name} in your project</h2>
            <p className="mt-1 text-sm text-muted-foreground">Works in any shadcn/ui project with Tailwind CSS v4. Light and dark are both included.</p>
          </div>
          <SwankButton variant="ghost" size="icon" aria-label="Close" onClick={() => ref.current?.close()}><X /></SwankButton>
        </div>
        <div className="mt-4">
          <Tabs label="How to add it" options={["Command", "CSS"]} value={way} onValueChange={setWay}>
            <SegmentedControl label="Package manager" options={managers} value={manager} onValueChange={setManager} className="max-sm:hidden" />
          </Tabs>
        </div>
        {way === "Command" ? (
          <div className="space-y-3">
            <div className="overflow-hidden rounded-xl bg-muted/60 p-4 font-mono text-[13px] leading-6 dark:bg-card">
              <code className={long ? "line-clamp-4 break-all" : "break-words"}>{command}</code>
            </div>
            <SwankButton variant="primary" size="lg" onClick={() => copy(command)} className="w-full">
              {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy the command"}
            </SwankButton>
            <p className="text-[13px] text-muted-foreground">
              Run it in your project folder. It replaces the colors, corners{fonts ? " and fonts" : ""} in your CSS file, so commit your work first if you may want them back.
              {long && " The command is long because your whole theme is inside it."}
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm">
            {fonts && (
              <>
                <p>1. Install the {packagesFor(theme).length > 1 ? "fonts" : "font"}.</p>
                <CodeBlock plain code={`${adders[manager]} ${packagesFor(theme).join(" ")}`} />
                <p>2. Add this below the other imports in your CSS file.</p>
                <CodeBlock plain code={importsFor(theme)} />
              </>
            )}
            <p>{fonts ? "3. Paste this" : "Paste this"} at the end of the same file. You don't have to remove anything.</p>
            <CodeBlock plain fold key={String(fonts)} code={toPaste(theme, fonts)} />
          </div>
        )}
        <div className="mt-5 border-t border-border/70 pt-4">
          <Switch checked={fonts} onCheckedChange={setFonts} row label="Include the fonts" description="Turn this off if your project already loads its own, for example with next/font." />
        </div>
      </div>
    </dialog>
  )
}
