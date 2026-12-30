import { DecodeText } from "@/components/swank/decode-text"

export default function Demo() {
  return (
    <section className="flex min-h-88 w-full flex-col justify-center items-center text-center px-4 py-8">
      <h2><DecodeText text="Meet me by the clock" className="text-4xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl text-balance" /></h2>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">Messages that only two people can open. Not us, not your phone company, not the bored person behind you.</p>
      <button type="button" className="mt-7 h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Send the first one</button>
    </section>
  )
}
