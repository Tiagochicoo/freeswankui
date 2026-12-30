import { BeamCore } from "@/components/swank/beam-core"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <BeamCore className="max-sm:h-[68%]! max-sm:[mask-image:linear-gradient(#000_65%,transparent)] sm:left-[30%]! sm:[mask-image:linear-gradient(to_right,transparent,#000_30%)]" />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold tracking-[-0.02em]">Pinpoint</span>
          <span className="text-muted-foreground">4 sources connected</span>
        </div>
        <div className="mt-auto max-w-xs">
          <h2 className="text-3xl sm:text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Find it in one place</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-muted-foreground">One search across mail, files and meetings. Answers in under a second.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Try a search</button>
          </div>
        </div>
      </div>
    </section>
  )
}
