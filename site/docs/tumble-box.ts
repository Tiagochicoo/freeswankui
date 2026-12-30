import type { Doc } from "../doc-types"

export default {
  usage: `import { TumbleBox } from "@/components/swank/tumble-box"

<TumbleBox className="h-72">
  <span className="rounded-full bg-muted px-4 py-2">Design</span>
  <span className="rounded-full bg-muted px-4 py-2">Code</span>
</TumbleBox>`,
  api: [
    {
      component: "TumbleBox",
      props: [
        { name: "children", type: "React.ReactNode", description: "One element per thing. They fall in from the top." },
        { name: "gravity", type: "number", default: "1", description: "1 is normal, 0 floats." },
        { name: "label", type: "string", default: "\"Things in a box\"", description: "Names the box for screen readers. The arrow keys shove the pile and Space tosses it." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
