import type { Doc } from "../doc-types"

export default {
  usage: `import { TurnGuide } from "@/components/swank/turn-guide"

<TurnGuide start={start} legs={legs} progress={progress} now={now} />`,
  api: [
    {
      component: "TurnGuide",
      props: [
        { name: "start", type: "GuidePoint", description: "Where the route starts, in meters on your map. Down is south." },
        { name: "legs", type: "GuideLeg[]", description: "One part for each street, in order. Turns are worked out from the corners." },
        { name: "progress", type: "number", description: "Meters traveled so far." },
        { name: "streets", type: "[from: GuidePoint, to: GuidePoint][]", description: "The other streets, as lines from one point to another." },
        { name: "areas", type: "GuideArea[]", description: "Parks, water and buildings." },
        { name: "pace", type: "number", default: "80", description: "Meters per minute, used for the time left." },
        { name: "now", type: "Date", description: "The time now, to tell the arrival." },
        { name: "onEnd", type: "() => void", description: "Called from the End button." },
      ],
    },
  ],
} satisfies Doc
