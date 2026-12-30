import { ProductArt } from "@/components/swank/product-art"

const list = [
  ["mug", "#c96f4a"],
  ["lamp", "#d9a441"],
  ["vase", "#5b86a8"],
  ["chair", "#4f7a64"],
  ["tote", "#d8b48a"],
  ["headphones", "#6b6f7a"],
  ["clock", "#b5485d"],
  ["bottle", "#7a6bb0"],
] as const
export default function Demo() {
  return (
    <div className="grid w-full max-w-md grid-cols-4 gap-2">
      {list.map(([kind, color]) => (
        <div key={kind} className="aspect-square rounded-2xl bg-muted/60 p-2">
          <ProductArt kind={kind} color={color} label={kind} />
        </div>
      ))}
    </div>
  )
}
