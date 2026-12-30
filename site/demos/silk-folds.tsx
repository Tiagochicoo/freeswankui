import { SilkFolds } from "@/components/swank/silk-folds"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl ring-1 ring-border">
      <SilkFolds />
      <div className="relative flex size-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold tracking-[-0.02em]">Tilde &amp; Thread</span>
          <span className="text-foreground/75">Spring 2027</span>
        </div>
        <div className="mt-auto max-w-md">
          <h2 className="text-4xl sm:text-5xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance">Bedding that breathes</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-balance text-foreground/75">Mulberry silk, woven slowly in small runs and washed until it is soft on the first night.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button type="button" className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Shop the set</button>
            <button type="button" className="h-10 rounded-full bg-background/60 px-5 text-sm font-medium ring-1 ring-foreground/15 backdrop-blur-md transition active:scale-[0.97] hover:bg-background/90 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Feel a swatch</button>
          </div>
        </div>
      </div>
    </section>
  )
}
