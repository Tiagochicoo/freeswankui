import { Disclosure } from "@/components/swank/collapse"

export default function Demo() {
  return (
    <div className="w-full max-w-sm divide-y divide-border/70 rounded-2xl bg-card px-4 py-2 shadow-xs ring-1 ring-border/70">
      {[
        ["What does it cost?", "Nothing. Every piece is free and open source."],
        ["Can I change the code?", "Yes. The files land in your project and are yours to edit."],
        ["Does it work in dark mode?", "Yes, every piece follows your theme."],
      ].map(([title, text], i) => (
        <Disclosure key={title} title={<span className="font-medium">{title}</span>} defaultOpen={i === 0}>
          <p className="pb-3 pl-5.5 leading-5 text-muted-foreground">{text}</p>
        </Disclosure>
      ))}
    </div>
  )
}
