import { NameCursor } from "@/components/swank/name-cursor"

export default function Demo() {
  return (
    <NameCursor name="Carla" idle className="flex h-72 w-full max-w-2xl items-center justify-center rounded-2xl bg-muted/50 ring-1 ring-border">
      <p className="text-lg text-muted-foreground">Move around in here</p>
    </NameCursor>
  )
}
