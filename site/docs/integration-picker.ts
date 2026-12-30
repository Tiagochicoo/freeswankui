import type { Doc } from "../doc-types"

export default {
  usage: `import { IntegrationPicker } from "@/components/swank/integration-picker"

<IntegrationPicker items={items} connected={connected} onToggle={toggle} mark={<Logo />} />`,
  api: [
    {
      component: "IntegrationPicker",
      props: [
        { name: "items", type: "{ id: string; name: string; summary: string; group: string; icon: React.ReactNode; can: string[] }[]", description: "The services. Keep services of one group next to each other." },
        { name: "connected", type: "string[]", description: "Ids of the connected services." },
        { name: "onToggle", type: "(id: string) => void", description: "Called by the connect and disconnect button." },
        { name: "mark", type: "React.ReactNode", description: "Your own logo, on the left of the link." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
