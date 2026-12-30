import { Kbd } from "@/components/swank/kbd"

export default function Demo() {
  return (
    <div className="w-full max-w-60 space-y-3 text-[13px]">
      {[
        ["Search", "mod+k"],
        ["Send", "mod+enter"],
        ["New issue", "c"],
        ["Close", "esc"],
      ].map(([label, keys]) => (
        <div key={label} className="flex items-center justify-between">
          {label}
          <Kbd keys={keys} />
        </div>
      ))}
    </div>
  )
}
