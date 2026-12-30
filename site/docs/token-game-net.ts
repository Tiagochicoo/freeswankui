import type { Doc } from "../doc-types"

export default {
  usage: `import { TokenGameNet } from "@/components/swank/token-game-net"

<TokenGameNet
  places={[
    { id: "a", label: "Requests", x: 0, y: 0 },
    { id: "b", label: "Drafts", x: 320, y: 0 },
  ]}
  steps={[{ id: "s", label: "Write", x: 160, y: 0, takes: ["a"], gives: ["b"] }]}
  tokens={tokens}
  onTokensChange={setTokens}
/>`,
  api: [
    {
      component: "TokenGameNet",
      props: [
        { name: "places", type: "NetPlace[]", description: "The circles that hold tokens. x and y are pixels from the top left." },
        { name: "steps", type: "NetStep[]", description: "The boxes that move tokens on." },
        { name: "tokens", type: "Record<string, number>", description: "How many tokens each place holds, by id." },
        { name: "onTokensChange", type: "(tokens: Record<string, number>) => void", description: "Runs with the new counts after a step was pressed." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "NetPlace",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "The name below the circle." },
        { name: "x", type: "number", description: "Pixels from the left." },
        { name: "y", type: "number", description: "Pixels from the top." },
      ],
    },
    {
      component: "NetStep",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "The name of the step." },
        { name: "x", type: "number", description: "Pixels from the left." },
        { name: "y", type: "number", description: "Pixels from the top." },
        { name: "takes", type: "string[]", description: "Ids of the places it takes a token from. It can be pressed when each of them has one." },
        { name: "gives", type: "string[]", description: "Ids of the places that get a token." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Runs the step in focus, when it is ready." },
  ],
} satisfies Doc
