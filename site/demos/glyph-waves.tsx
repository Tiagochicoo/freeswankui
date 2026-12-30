import { GlyphWaves } from "@/components/swank/glyph-waves"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 ring-1 ring-border">
      <GlyphWaves className="[mask-image:radial-gradient(64%_58%_at_50%_50%,transparent_45%,#000)]" />
      <figure className="relative max-w-xl px-6 text-center">
        <blockquote className="text-2xl leading-[1.25] font-medium tracking-[-0.03em] text-balance sm:text-3xl">We deleted four dashboards and kept one page of plain text.</blockquote>
        <figcaption className="mt-6 text-sm"><span className="font-medium">Ryo Tanabe</span> <span className="text-muted-foreground">Head of infrastructure</span></figcaption>
      </figure>
    </section>
  )
}
