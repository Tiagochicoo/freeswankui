import { useSteps } from "@/components/swank/elapsed-time"
import { InboxDispatcher, type IncomingItem } from "@/components/swank/inbox-dispatcher"

const mail: [string, string, IncomingItem["kind"], number][] = [
  ["Julia Stone", "Where is my apron?", "mail", 0],
  ["Cedar Mill", "Your December invoice", "mail", 1],
  ["Tom Reed", "The box came damaged", "chat", 2],
  ["Unknown caller", "Something about a lease", "call", 3],
  ["Ana Beck", "Can I change my order?", "chat", 0],
]
export default function Demo() {
  const [tick] = useSteps(100000, 1100)
  const at = Math.floor(tick / 2)
  const [from, text, kind, team] = mail[at % 5]
  const count = (i: number) => mail.reduce((sum, item, n) => sum + (item[3] === i ? Math.floor((at + 4 - n) / 5) : 0), 0)
  return (
    <InboxDispatcher
      className="max-w-3xl"
      dispatcher="Baton"
      waiting={12 - (at % 5)}
      item={{ id: String(at), from, text, kind }}
      team={tick % 2 ? `t${team}` : undefined}
      teams={["Orders", "Money", "Returns", "You"].map((label, i) => ({ id: `t${i}`, label, count: [31, 12, 8, 2][i] + count(i), you: i === 3 }))}
    />
  )
}
