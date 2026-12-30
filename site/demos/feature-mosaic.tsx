import { FeatureMosaic } from "@/components/swank/blocks/feature-mosaic"
import { SectionHeading } from "@/components/swank/section-heading"

const bars = [34, 52, 41, 68, 59, 83, 72, 94]
export default function Demo() {
  return (
    <FeatureMosaic
      heading={
        <SectionHeading align="left" title="Everything a small theater forgets at half past seven">
          Curtain keeps the seats, the cues and the coats in one place.
        </SectionHeading>
      }
      cards={[
        {
          wide: true,
          title: "Seats that sell themselves",
          text: "People pick a chair on the plan. You see the room fill up as it happens.",
          picture: (
            <div className="absolute inset-x-8 top-7 grid grid-cols-12 gap-2">
              {Array.from({ length: 60 }, (_, i) => (
                <span
                  key={i}
                  className={`aspect-square rounded-t-lg rounded-b-sm transition-colors duration-500 ${[14, 15, 16, 28, 29, 41].includes(i) ? "bg-brand-600 dark:bg-brand-500" : (i * 7) % 5 < 2 ? "bg-foreground/45" : "bg-foreground/12 group-hover:bg-brand-500/30"}`}
                />
              ))}
            </div>
          ),
        },
        {
          title: "Cues on every phone",
          text: "Light, sound and stage hear the same countdown.",
          picture: (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-xs text-muted-foreground">Cue 24, blackout</p>
              <p className="text-6xl font-semibold tracking-[-0.05em] tabular-nums">0:07</p>
              <div className="mt-4 flex gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className={`h-1.5 w-7 rounded-full ${i < 4 ? "bg-red-500" : "bg-foreground/12"}`} />
                ))}
              </div>
            </div>
          ),
        },
        {
          title: "Coats, counted",
          text: "Print a tag, scan it later. No more lost scarves.",
          picture: (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="-rotate-6 rounded-2xl bg-background px-6 py-4 text-center shadow-lg ring-1 ring-border transition-[rotate] duration-300 group-hover:rotate-0">
                <p className="text-xs text-muted-foreground">Coat</p>
                <p className="text-4xl font-semibold tracking-[-0.04em] tabular-nums">117</p>
                <span className="mt-2 flex h-7 gap-0.5">
                  {Array.from({ length: 24 }, (_, i) => (
                    <span key={i} className="bg-foreground" style={{ width: (i * 5) % 3 ? 2 : 4 }} />
                  ))}
                </span>
              </div>
            </div>
          ),
        },
        {
          wide: true,
          title: "Know which night to add",
          text: "Compare every evening of the run and decide before the actors book a holiday.",
          picture: (
            <div className="absolute inset-x-8 top-8 bottom-0 flex items-end gap-3">
              {bars.map((bar, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-t-xl transition-[height] duration-500 ${i === 7 ? "bg-brand-600 dark:bg-brand-500" : "bg-foreground/12"}`}
                  style={{ height: `${bar}%` }}
                />
              ))}
            </div>
          ),
        },
      ]}
    />
  )
}
