import { NameCursor } from "@/components/swank/name-cursor"

export default function Demo() {
  return (
    <NameCursor
      name="Carla"
      idle
      className="flex h-96 w-full items-center justify-center rounded-2xl bg-muted/40 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] [background-size:20px_20px] p-6 ring-1 ring-border"
    >
      <article className="w-full max-w-sm rounded-xl bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_36px_-16px_rgb(0_0_0/0.2)] ring-1 ring-foreground/8">
        <p className="text-xs font-medium text-muted-foreground">Homepage, second draft</p>
        <h2 className="mt-2 text-2xl leading-tight font-semibold tracking-[-0.035em]">The invoice that chases itself</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Send it once. We follow up politely on day 7, 14 and 21, and stop the moment you are paid.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-lg bg-foreground px-3 py-2 text-[13px] font-medium text-background">Send an invoice</span>
          <span className="rounded-lg px-3 py-2 text-[13px] font-medium ring-1 ring-border">See an example</span>
        </div>
      </article>
    </NameCursor>
  )
}
