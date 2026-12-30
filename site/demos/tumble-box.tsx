import { TumbleBox } from "@/components/swank/tumble-box"

const tags = ["Research", "Sketching", "Type", "Color", "Motion", "Writing", "Prototypes", "Icons", "Testing", "Launch", "Support", "Coffee"]
const colors = ["from-indigo-500 to-indigo-600 text-white", "from-rose-500 to-rose-600 text-white", "from-amber-300 to-amber-400 text-amber-950", "from-emerald-600 to-emerald-700 text-white", "from-zinc-700 to-zinc-900 text-white dark:from-zinc-100 dark:to-zinc-300 dark:text-zinc-900"]

export default function Demo() {
  return (
    <TumbleBox label="What we do all day" className="h-80 max-w-2xl rounded-2xl bg-muted/40 shadow-[inset_0_2px_8px_rgb(0_0_0/0.06)] ring-1 ring-border">
      {tags.map((tag, i) => <span key={tag} className={`block rounded-full bg-linear-to-b px-5 py-2.5 text-lg font-semibold tracking-tight shadow-[inset_0_1.5px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.18),0_1px_2px_rgb(0_0_0/0.25)] ${colors[i % colors.length]}`}>{tag}</span>)}
    </TumbleBox>
  )
}
