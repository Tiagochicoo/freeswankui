import { Sprout } from "lucide-react"

import { JoinForm } from "@/components/swank/blocks/join-form"

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
export default function Demo() {
  return (
    <JoinForm
      brand={
        <>
          <Sprout className="size-5 text-emerald-600 dark:text-emerald-400" />
          Allotment
        </>
      }
      title="Claim your plot"
      signInHref="#in"
      onResend={() => {}}
      onJoin={() => wait(700)}
      onCode={async (code) => {
        await wait(400)
        return code === "123456"
      }}
    />
  )
}
