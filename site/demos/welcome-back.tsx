import { Sailboat } from "lucide-react"

import { WelcomeBack } from "@/components/swank/blocks/welcome-back"

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
export default function Demo() {
  return (
    <WelcomeBack
      brand={
        <>
          <Sailboat className="size-5 text-brand-600 dark:text-brand-400" />
          Slipway
        </>
      }
      title="Good to see you"
      text="Your boats are where you left them."
      caption="Every mooring, booking and tide in one place."
      joinHref="#join"
      onMailLink={() => wait(800)}
      onSignIn={async (_, password) => {
        await wait(800)
        if (password.length < 6) return "That is not the password we have"
      }}
    />
  )
}
