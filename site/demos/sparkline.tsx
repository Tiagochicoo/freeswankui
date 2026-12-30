import { Sparkline } from "@/components/swank/sparkline"

export default function Demo() {
  return <Sparkline label="Rising trend" values={[3, 5, 4, 7, 6, 9, 8, 12]} className="h-12 w-40" />
}
