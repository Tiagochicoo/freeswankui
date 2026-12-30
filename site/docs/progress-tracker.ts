import type { Doc } from "../doc-types"

export default {
  usage: `import { ProgressTracker } from "@/components/swank/progress-tracker"

<ProgressTracker title="Get started" steps={steps} done={done} onToggle={toggle} />`,
  examples: [
    { file: "sections", title: "Sections", description: "Pass groups for a longer list. The section with the next step is open, and it makes way for the one after when it's finished." },
    { file: "finished", title: "When it's done", description: "Finish the last step to see what replaces the list." },
  ],
  api: [
    {
      component: "ProgressTracker",
      props: [
        { name: "title", type: "string", description: "The heading. It also names the progress bar." },
        { name: "steps", type: "TrackerStep[]", description: "One short list. Leave it out if you pass groups." },
        { name: "groups", type: "{ title: string; steps: TrackerStep[] }[]", description: "A longer list in sections that fold." },
        { name: "done", type: "string[]", description: "Ids of the finished steps." },
        { name: "onToggle", type: "(id: string) => void", description: "Called when someone ticks or unticks a step." },
        { name: "meter", type: `"line" | "ticks"`, description: "How the bar looks. Ticks if there are groups, a line if not." },
        { name: "progress", type: `"steps" | "percent"`, default: `"steps"`, description: `Writes "2 of 4" or "50%".` },
        { name: "finished", type: "React.ReactNode", description: "Takes the place of the list once every step is done." },
        { name: "...props", type: `React.ComponentProps<"section">`, description: "Everything a section takes." },
      ],
    },
    {
      component: "TrackerStep",
      props: [
        { name: "id", type: "string", description: "The id used in done and onToggle." },
        { name: "label", type: "string", description: "What to do." },
        { name: "detail", type: "string", description: "A second line, shown while the step is open." },
        { name: "action", type: "{ label: string; onClick: () => void }", description: "A button on the step when it is the next one. Without it the step says Next." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Move between the steps and the sections." },
    { keys: "Space, Enter", action: "Tick a step, or open and close a section." },
  ],
} satisfies Doc
