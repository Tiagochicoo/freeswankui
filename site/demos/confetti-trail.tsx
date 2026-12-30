import { ConfettiTrail } from "@/components/swank/confetti-trail"

export default function Demo() {
  return (
    <section className="relative flex h-96 w-full items-center justify-center overflow-hidden rounded-2xl bg-background px-6 text-foreground ring-1 ring-border">
      <ConfettiTrail idle />
      <div className="relative flex max-w-lg flex-col items-center text-center">
        <p className="text-xs font-medium text-muted-foreground">Click anywhere to celebrate</p>
        <h2 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl">You shipped it</h2>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-balance text-muted-foreground">Version two is live for all 1,204 customers. Take the afternoon off.</p>
        <button type="button" className="mt-6 h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Tell the team</button>
      </div>
    </section>
  )
}
