import { TerminalReplay } from "@/components/swank/terminal-replay"

export default function Demo() {
  return (
    <TerminalReplay
      loop
      title="swank"
      className="max-w-lg"
      lines={[
        { kind: "command", text: "npx shadcn add Tiagochicoo/freeswankui/dock" },
        { text: "Checking registry" },
        { text: "Installing dependencies" },
        { kind: "success", text: "Created components/swank/dock.tsx" },
        { kind: "command", text: "npm run dev" },
        { text: "Ready on localhost:3000" },
      ]}
    />
  )
}
