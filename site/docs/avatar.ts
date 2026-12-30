import type { Doc } from "../doc-types"

export default {
  usage: `import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"

<SwankAvatar name="Ana Beck" status="online" className="size-8" />
<AvatarStack names={["Ana Beck", "Idris Kaplan", "Julia Stone", "Ryo Tanabe"]} />`,
  examples: [
    { file: "stack", title: "Stack", description: "Shows the first few people and counts the rest." },
    { file: "sizes", title: "Sizes and shapes", description: "A size class sets everything, including the initials. Squares suit workspaces." },
  ],
  api: [
    {
      component: "SwankAvatar",
      props: [
        { name: "name", type: "string", description: "The person or team. It gives the initials, the color and the label for screen readers." },
        { name: "src", type: "string", description: "A photo to show instead of the initials." },
        { name: "shape", type: `"circle" | "square"`, default: `"circle"`, description: "Square suits workspaces and teams." },
        { name: "status", type: `"online" | "away" | "busy" | "offline"`, description: "Adds a dot in the corner." },
        { name: "className", type: "string", description: "Set the size here, such as size-10." },
      ],
    },
    {
      component: "AvatarStack",
      props: [
        { name: "names", type: "string[]", description: "Everyone in the group." },
        { name: "max", type: "number", default: "3", description: "Avatars shown before the count." },
        { name: "size", type: "string", default: `"size-6"`, description: "A size class for each avatar." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
