import type { Doc } from "../doc-types"

export default {
  usage: `import { SwankButton } from "@/components/swank/button"
import { Popover } from "@/components/swank/popover"

<Popover label="Share options" trigger="Share" title="Share this file" placement="bottom-end">
  {(close) => <SwankButton onClick={close}>Copy link</SwankButton>}
</Popover>`,
  api: [
    {
      component: "Popover",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "trigger", type: "React.ReactNode", description: "What the trigger button shows." },
        { name: "triggerProps", type: "SwankButtonProps", description: "Props for the trigger button." },
        { name: "placement", type: "Placement", description: "Which side it opens on, such as \"bottom-start\" or \"right-center\". It moves to another side when there is no room." },
        { name: "title", type: "string", description: "The heading." },
        { name: "description", type: "string", description: "A second line under the title." },
        {
          name: "children",
          type: "React.ReactNode | ((close: () => void) => React.ReactNode)",
          description: "Pass a function to get a `close` callback.",
        },
      ],
    },
  ],
} satisfies Doc
