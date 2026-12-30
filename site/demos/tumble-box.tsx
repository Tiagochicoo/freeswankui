import { TumbleBox } from "@/components/swank/tumble-box"

const tags = ["Research", "Sketching", "Type", "Color", "Motion", "Writing", "Prototypes", "Icons", "Testing", "Launch", "Support", "Coffee"]
const colors = ["bg-indigo-500 text-white", "bg-rose-500 text-white", "bg-amber-400 text-amber-950", "bg-emerald-500 text-white", "bg-foreground text-background"]

export default function Demo() {
  return (
    <TumbleBox className="h-80 max-w-2xl rounded-2xl ring-1 ring-border">
      {tags.map((tag, i) => <span key={tag} className={`block rounded-full px-5 py-2.5 text-lg font-medium ${colors[i % colors.length]}`}>{tag}</span>)}
    </TumbleBox>
  )
}
