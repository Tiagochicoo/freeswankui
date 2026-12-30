import type { Doc } from "../doc-types"

export default {
  usage: `import { ProgressRing } from "@/components/swank/progress-ring"

<ProgressRing label={label} />`,
  api: [
    {
      component: "ProgressRing",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "number", description: "Leave it out while the end is unknown, and the ring spins." },
        { name: "max", type: "number", default: "100", description: "The highest allowed value." },
        { name: "tone", type: "RingTone", default: '"neutral"', description: "The color." },
        { name: "size", type: "number", default: "64", description: "Width and height in pixels." },
        { name: "thickness", type: "number", default: "Math.max", description: "Width of the line in pixels." },
        {
          name: "children",
          type: "React.ReactNode",
          description: "What to show in the middle. Rings of 40px and up show the percentage by default.",
        },
      ],
    },
    {
      component: "GoalRings",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "goals", type: "RingGoal[]", description: "Outermost first. Three is the most that stays readable." },
        { name: "size", type: "number", default: "132", description: "" },
        { name: "thickness", type: "number", default: "11", description: "" },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
