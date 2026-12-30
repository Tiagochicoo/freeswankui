import { AgentMark } from "@/components/swank/agent-mark"

const team = [
  ["Finch", "Reading 12 reviews", true],
  ["Nib", "Writing the menu", true],
  ["Wick", "Planning the week", true],
  ["Penny", "Matched 88 payments", false],
  ["Baton", "Sent 14 replies", false],
  ["Tally", "Closed the books", false],
] as const

export default function Demo() {
  return (
    <div className="w-full max-w-md text-[13px]">
      <ul className="grid gap-2 sm:grid-cols-2">
        {team.map(([name, text, working]) => (
          <li key={name} className="flex items-center gap-3 rounded-2xl bg-card p-2.5 shadow-xs ring-1 ring-border/70">
            <AgentMark tile name={name} working={working} className="size-10.5 rounded-xl" />
            <span className="min-w-0">
              <span className="block font-medium">{name}</span>
              <span className="block truncate text-xs text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex flex-wrap items-center justify-center gap-3" aria-label="More faces">
        {["Echo", "Sage", "Robin", "Moss", "Wren", "Cole", "Pip", "Juno", "Otto"].map((name) => (
          <AgentMark key={name} name={name} />
        ))}
      </p>
    </div>
  )
}
