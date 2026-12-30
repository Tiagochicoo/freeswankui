import { HeroSpotlight } from "@/components/swank/blocks/hero-spotlight"
import { BrowserFrame } from "@/components/swank/browser-frame"
import { CoverArt } from "@/components/swank/cover-art"

const week = [
  ["Lambing check", "6:30", 1],
  ["Move the north flock", "9:00", 2],
  ["Vet visit", "11:15", 3],
  ["Order hay", "14:00", 1],
  ["Fix the far gate", "16:30", 2],
] as const
export default function Demo() {
  return (
    <HeroSpotlight
      notice={{ text: "Works without a signal in the field", href: "#offline" }}
      title="Know where every sheep is before breakfast"
      text="Pasture keeps the flock, the weather and the day's jobs on one screen, so you can put the phone away again."
      primary={{ label: "Start with ten sheep", href: "#start" }}
      secondary={{ label: "Watch it work", href: "#tour" }}
    >
      <BrowserFrame url="pasture.example/today" tabs={["Today"]}>
        <div className="grid grid-cols-[1fr_1.3fr] gap-4 p-5 text-[13px]">
          <div className="space-y-2">
            {week.map(([job, time, tone]) => (
              <div key={job} className="flex items-center gap-3 rounded-xl px-3 py-2.5 ring-1 ring-border/70">
                <span className={`size-2 rounded-full ${["", "bg-brand-500", "bg-amber-500", "bg-emerald-500"][tone]}`} />
                <span className="font-medium">{job}</span>
                <span className="ml-auto text-muted-foreground tabular-nums">{time}</span>
              </div>
            ))}
          </div>
          <div className="relative h-72 overflow-hidden rounded-xl">
            <CoverArt scene="hills" palette="moss" />
            {[
              [30, 62],
              [36, 70],
              [58, 76],
              [64, 68],
              [44, 84],
            ].map(([x, y]) => (
              <span key={x} className="absolute size-3 rounded-full bg-white shadow ring-4 ring-white/30" style={{ left: `${x}%`, top: `${y}%` }} />
            ))}
            <span className="absolute top-3 left-3 rounded-lg bg-black/45 px-2.5 py-1 text-xs text-white backdrop-blur">North field, 42 of 42</span>
          </div>
        </div>
      </BrowserFrame>
    </HeroSpotlight>
  )
}
