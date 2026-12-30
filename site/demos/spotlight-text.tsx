import { SpotlightText } from "@/components/swank/spotlight-text"

export default function Demo() {
  return (
    <section className="flex min-h-88 w-full flex-col items-center justify-center px-4 py-8 text-center">
      <SpotlightText
        size="13rem"
        text="The bakery on Fern Street lights its ovens at four, long before anyone is hungry."
        className="max-w-2xl text-3xl leading-[1.12] font-semibold tracking-[-0.04em] text-balance sm:text-5xl"
      />
      <p className="mt-6 text-sm text-muted-foreground">Chapter one, page 3</p>
    </section>
  )
}
