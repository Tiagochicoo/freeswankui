import type { Doc } from "../doc-types"

export default {
  usage: `import { CurveMarquee } from "@/components/swank/curve-marquee"

<CurveMarquee text="Take the long way home" />`,
  api: [
    {
      component: "CurveMarquee",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "bend", type: "number", default: "0.6", description: "The height of the wave, from 0 to 1. Negative values turn it over." },
        { name: "ribbon", type: "boolean", default: "false", description: "Prints the text on a colored band." },
        { name: "speed", type: "number", default: "4", description: "Percent of the path per second. Negative values run backwards." },
        { name: "...props", type: "Omit<React.ComponentProps<\"svg\">, \"children\">", description: "Everything else an svg takes. The text color colors the ribbon too." },
      ],
    },
  ],
} satisfies Doc
