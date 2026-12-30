import { FanCards } from "@/components/swank/fan-cards"

const cards = [
  { suit: "Mon", note: "Plan", color: "from-sky-400 to-blue-600" },
  { suit: "Tue", note: "Build", color: "from-violet-400 to-indigo-600" },
  { suit: "Wed", note: "Review", color: "from-fuchsia-400 to-purple-600" },
  { suit: "Thu", note: "Ship", color: "from-rose-400 to-pink-600" },
  { suit: "Fri", note: "Rest", color: "from-amber-300 to-orange-500" },
]

export default function Demo() {
  return (
    <FanCards open className="p-10">
      {cards.map((card) => (
        <div key={card.suit} className={`flex h-44 w-32 flex-col justify-between rounded-xl bg-linear-to-br p-3.5 text-white shadow-lg ring-1 ring-black/10 ${card.color}`}>
          <span className="text-sm font-medium">{card.suit}</span>
          <span className="text-xl font-semibold tracking-tight">{card.note}</span>
        </div>
      ))}
    </FanCards>
  )
}
