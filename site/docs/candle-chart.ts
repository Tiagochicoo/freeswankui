import type { Doc } from "../doc-types"

export default {
  usage: `import { CandleChart } from "@/components/swank/candle-chart"

<CandleChart candles={candles} label={label} />`,
  api: [
    {
      component: "CandleChart",
      props: [
        { name: "candles", type: "Candle[]", description: "Oldest first." },
        { name: "label", type: "string", description: "What the chart shows, for screen readers." },
        { name: "visible", type: "number", default: "60", description: "How many candles are in view at first." },
        { name: "average", type: "number", default: "20", description: "Length of the average line, in candles. 0 hides it." },
        { name: "marks", type: "{ price: number; label: string }[]", description: "Marks prices with a dashed line, such as what you paid." },
        { name: "height", type: "number", default: "320", description: "In pixels, volume and dates included." },
        { name: "formatPrice", type: "(price: number) => string", description: "Turns a price into text, such as adding a currency." },
        { name: "formatTime", type: "(time: string) => string", description: "Turns the time of a candle into text." },
      ],
    },
  ],
} satisfies Doc
