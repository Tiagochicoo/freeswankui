import { ConfettiTrail } from "@/components/swank/confetti-trail"

export default function Demo() {
  return (
    <div className="relative flex h-80 w-full max-w-3xl items-center justify-center overflow-hidden rounded-2xl ring-1 ring-border">
      <ConfettiTrail idle />
      <p className="relative text-lg text-muted-foreground">Move around in here</p>
    </div>
  )
}
