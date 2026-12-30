import { NeonText } from "@/components/swank/neon-text"

export default function Demo() {
  return (
    <section className="dark relative flex h-88 w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#17121a] text-foreground ring-1 ring-border">
      {/* A tiled wall that catches the light of the sign. */}
      <div aria-hidden className="absolute inset-0 [background-image:linear-gradient(to_right,rgb(0_0_0/0.45)_2px,transparent_2px),linear-gradient(to_bottom,rgb(0_0_0/0.45)_2px,transparent_2px)] [background-size:56px_28px]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_65%_at_50%_46%,rgb(217_70_239/0.26),transparent)]" />
      <h2 className="relative text-center"><NeonText text="Noodles till two" className="text-balance text-5xl font-medium tracking-[-0.02em] sm:text-7xl" /></h2>
      <p className="relative mt-6"><NeonText text="open late" color="#22d3ee" className="text-xl font-medium tracking-[0.02em] sm:text-2xl" /></p>
    </section>
  )
}
