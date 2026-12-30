import { SwankAvatar } from "@/components/swank/avatar"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <SwankAvatar name="Lea Roth" />
      <SwankAvatar name="Lea Roth" className="size-9" />
      <SwankAvatar name="Lea Roth" className="size-12" status="online" />
      <SwankAvatar name="Copper Whisk" shape="square" />
      <SwankAvatar name="Copper Whisk" shape="square" className="size-9" />
      <SwankAvatar name="Copper Whisk" shape="square" className="size-12" />
    </div>
  )
}
