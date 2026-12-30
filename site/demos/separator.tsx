import { Bold, Italic, Link, List, Quote, Underline } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { IconButton } from "@/components/swank/icon-button"
import { Separator } from "@/components/swank/separator"

const messages = {
  Yesterday: [["Tom Reed", "The new labels came back from the printer."]],
  Today: [
    ["Mina Okoye", "They look great. Can we have 200 more?"],
    ["Ryo Tanabe", "Ordered. They arrive on Thursday."],
  ],
}

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70">
      {Object.entries(messages).map(([day, list]) => (
        <section key={day} className="mb-4 space-y-3">
          <Separator fade>{day}</Separator>
          {list.map(([who, text]) => (
            <div key={text} className="flex gap-2.5">
              <SwankAvatar name={who} className="mt-0.5" />
              <p className="min-w-0 leading-5">
                <span className="block font-medium">{who}</span>
                <span className="text-muted-foreground">{text}</span>
              </p>
            </div>
          ))}
        </section>
      ))}
      <Separator className="-mx-4 w-auto" />
      <div className="-mx-2 -mb-2 flex items-center gap-0.5 pt-2">
        <IconButton small label="Bold"><Bold /></IconButton>
        <IconButton small label="Italic"><Italic /></IconButton>
        <IconButton small label="Underline"><Underline /></IconButton>
        <Separator orientation="vertical" className="mx-1.5 my-1.5" />
        <IconButton small label="List"><List /></IconButton>
        <IconButton small label="Quote"><Quote /></IconButton>
        <Separator orientation="vertical" className="mx-1.5 my-1.5" />
        <IconButton small label="Link"><Link /></IconButton>
      </div>
    </div>
  )
}
