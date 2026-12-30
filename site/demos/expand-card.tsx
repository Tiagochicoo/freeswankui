import { ExpandCard } from "@/components/swank/expand-card"

const places = [
  { name: "Fish market", color: "from-sky-400 to-indigo-600", text: "Go before eight, when the boats come in and the cafe on the pier opens its shutters." },
  { name: "Cedar hill", color: "from-emerald-400 to-teal-700", text: "The path is steep for ten minutes and flat for an hour. Bring water." },
]

export default function Demo() {
  return (
    <div className="flex gap-4">
      {places.map((place) => (
        <ExpandCard
          key={place.name}
          title={place.name}
          details={
            <>
              <div className={`h-56 bg-linear-to-br ${place.color}`} />
              <div className="p-6">
                <h2 className="text-2xl font-semibold tracking-tight">{place.name}</h2>
                <p className="mt-2 text-muted-foreground">{place.text}</p>
              </div>
            </>
          }
        >
          <span className={`flex h-52 w-44 items-end rounded-2xl bg-linear-to-br p-4 text-lg font-semibold text-white shadow-lg ${place.color}`}>{place.name}</span>
        </ExpandCard>
      ))}
    </div>
  )
}
