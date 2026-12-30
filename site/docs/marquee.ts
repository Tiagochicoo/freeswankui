import type { Doc } from "../doc-types"

export default {
  usage: `import { Marquee } from "@/components/swank/marquee"

<Marquee className="gap-6">
  <span>Invoices</span>
  <span>Payroll</span>
</Marquee>`,
  api: [
    {
      component: "Marquee",
      props: [
        { name: "children", type: "React.ReactNode", description: "What scrolls by. It is repeated to fill the row." },
        { name: "speed", type: "number", default: "50", description: "Pixels per second." },
        { name: "reverse", type: "boolean", default: "false", description: "Scrolls to the right." },
        { name: "fade", type: "boolean", default: "true", description: "Fades both ends." },
        { name: "pauseOnHover", type: "boolean", default: "true", description: "Stops under the pointer." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes. Set the space between items with a gap class." },
      ],
    },
  ],
} satisfies Doc
