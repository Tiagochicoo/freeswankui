import { TerminalReplay } from "@/components/swank/terminal-replay"

export default function Demo() {
  return (
    <TerminalReplay
      loop
      title="swank, zsh"
      className="max-w-lg"
      lines={[
        { kind: "command", text: "npx shadcn add Tiagochicoo/freeswankui/dock" },
        { text: "Checking registry", aside: "0.4s", wait: 700 },
        { text: "Installing dependencies", aside: "2.1s", wait: 1300 },
        { kind: "success", text: "Created components/swank/dock.tsx" },
        { kind: "command", text: "npm run build" },
        { text: "Compiling 214 files", aside: "3.8s", wait: 1500 },
        { kind: "success", text: "Built in 3.8 seconds, 61 kB" },
      ]}
    />
  )
}
