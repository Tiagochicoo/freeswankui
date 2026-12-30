import type { Doc } from "../doc-types"

export default {
  usage: `import { PhoneFrame } from "@/components/swank/phone-frame"

<PhoneFrame turn={-18}>
  <img src="/screen.png" alt="The inbox" />
</PhoneFrame>`,
  api: [
    {
      component: "PhoneFrame",
      props: [
        { name: "turn", type: "number", default: "0", description: "Degrees it is turned to the side. It straightens on hover." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes. Set the width and the height follows." },
      ],
    },
  ],
} satisfies Doc
