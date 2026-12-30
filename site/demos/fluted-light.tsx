import { FlutedLight } from "@/components/swank/fluted-light"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full overflow-hidden rounded-2xl items-center justify-center px-5 ring-1 ring-border">
      <FlutedLight />
      <div className="relative w-full max-w-xs rounded-2xl bg-card/80 p-5 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_16px_40px_-12px_rgb(0_0_0/0.25)] ring-1 ring-foreground/10 backdrop-blur-xl sm:mr-auto sm:ml-10">
        <h2 className="text-lg font-semibold tracking-[-0.03em]">Room 12</h2>
        <p className="mt-1 text-sm text-muted-foreground">Tuesday, 14:00 to 15:30</p>
        <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="text-muted-foreground">Seats</dt>
            <dd className="font-medium tabular-nums">8</dd>
          </div>
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="text-muted-foreground">Screen</dt>
            <dd className="font-medium tabular-nums">Wireless</dd>
          </div>
          <div className="flex justify-between gap-6 py-2.5">
            <dt className="text-muted-foreground">Coffee</dt>
            <dd className="font-medium tabular-nums">On the way</dd>
          </div>
        </dl>
        <button type="button" className="mt-4 h-10 w-full rounded-lg bg-foreground text-sm font-medium text-background transition active:scale-[0.98] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Hold this room</button>
      </div>
    </section>
  )
}
