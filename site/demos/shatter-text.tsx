import { ShatterText } from "@/components/swank/shatter-text"

export default function Demo() {
  return (
    <section className="w-full text-center">
      <ShatterText text="Fragile" className="h-72 text-[6rem] sm:text-[11rem]" />
      <p className="text-[15px] text-muted-foreground">Click it. We pack everything as if you will.</p>
    </section>
  )
}
