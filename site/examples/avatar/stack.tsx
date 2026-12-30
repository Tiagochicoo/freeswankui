import { AvatarStack } from "@/components/swank/avatar"

const names = ["Ana Beck", "Idris Kaplan", "Julia Stone", "Ryo Tanabe", "Lea Roth", "Sam Diaz", "Tess Lund"]

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <AvatarStack names={names} />
      <AvatarStack names={names} max={4} size="size-9" />
    </div>
  )
}
