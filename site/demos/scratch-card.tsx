import { ScratchCard } from "@/components/swank/scratch-card"

export default function Demo() {
  return (
    <ScratchCard>
      <p className="text-sm text-muted-foreground">Your code</p>
      <p className="mt-1 font-mono text-3xl font-semibold tracking-widest">SUNNY20</p>
      <p className="mt-1 text-sm text-muted-foreground">Twenty percent off your next order</p>
    </ScratchCard>
  )
}
