import { SwankButton } from "@/components/swank/button"

export default function Demo() {
  return <div className="flex flex-wrap justify-center gap-2">{(["primary", "outline", "secondary", "ghost"] as const).map((v) => <SwankButton key={v} variant={v} className="capitalize">{v}</SwankButton>)}</div>
}
