import type { Doc } from "../doc-types"

export default {
  usage: `import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"

<Panel>
  <PanelHeader title="Storage" description="12 GB of 50 GB used" />
  <div className="px-4 pb-4">Your content</div>
</Panel>`,
  examples: [
    { file: "list", title: "With a list", description: "Rows run edge to edge, with a hairline between them." },
  ],
  api: [
    {
      component: "Panel",
      props: [
        { name: "...props", type: `React.ComponentProps<"section">`, description: "Everything a section takes." },
      ],
    },
    {
      component: "PanelHeader",
      props: [
        { name: "title", type: "React.ReactNode", description: "The heading." },
        { name: "description", type: "React.ReactNode", description: "A quiet line under the title." },
        { name: "icon", type: "React.ReactNode", description: "Sits in a soft tile before the title." },
        { name: "action", type: "React.ReactNode", description: "A button or control at the end." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "PanelFooter",
      props: [
        { name: "...props", type: `React.ComponentProps<"footer">`, description: "Everything a footer takes. Its children spread to both ends." },
      ],
    },
  ],
} satisfies Doc
