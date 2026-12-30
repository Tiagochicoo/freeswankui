import { AgentMark } from "@/components/swank/agent-mark"

export default function Demo() {
  return (
    <div className="grid grid-cols-3 gap-5 text-[13px]">
      {["Scout", "Ledger", "Quill", "Relay", "Beacon", "Tally"].map((name, i) => (
        <span key={name} className="flex items-center gap-2 font-medium">
          <AgentMark tile name={name} working={i < 3} />
          {name}
        </span>
      ))}
    </div>
  )
}
