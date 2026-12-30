import { GrainText } from "@/components/swank/grain-text"

export default function Demo() {
  return (
    <section className="w-full text-center">
      <GrainText text="pollen" className="h-60 text-[8rem] sm:h-72 sm:text-[13rem]" />
      <p className="mt-2 text-[15px] text-muted-foreground">The spring issue. Brush it with the mouse.</p>
    </section>
  )
}
