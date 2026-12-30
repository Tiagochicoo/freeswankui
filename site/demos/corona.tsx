import { Corona } from "@/components/swank/corona"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 dark bg-background text-foreground ring-1 ring-border">
      <Corona />
      <div className="relative flex max-w-44 flex-col items-center text-center">
        <h2 className="text-2xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Totality</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-balance text-muted-foreground">August 12, 2:14 long</p>
      </div>
    </section>
  )
}
