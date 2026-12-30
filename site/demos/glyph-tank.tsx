import { GlyphTank } from "@/components/swank/glyph-tank"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <GlyphTank className="top-1/4!" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="max-w-md">
          <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Write until it is calm</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">A plain text editor. No bars, no badges, no sync to wait for.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Download, 3 MB</button>
          </div>
        </div>
      </div>
    </section>
  )
}
