import type { Doc } from "../doc-types"

export default {
  usage: `import { Rating } from "@/components/swank/rating"

<Rating label="Your rating" value={value} onValueChange={setValue} />
<Rating label="Average" value={4.5} />`,
  api: [
    {
      component: "Rating",
      props: [
        { name: "label", type: "string", description: "Names the rating for screen readers." },
        { name: "value", type: "number", description: "The number of stars. Halves show when it is read-only." },
        { name: "onValueChange", type: "(value: number) => void", description: "Leave it out for a read-only rating. Pressing the current star gives 0." },
        { name: "max", type: "number", default: "5", description: "The number of stars." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "ThumbRating",
      props: [
        { name: "value", type: `"up" | "down"`, description: "The pressed thumb, if any." },
        { name: "onValueChange", type: `(value?: "up" | "down") => void`, description: "Called with the new thumb, or with nothing when it is pressed again." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Give one star more or less." },
  ],
} satisfies Doc
