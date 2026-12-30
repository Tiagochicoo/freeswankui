import type { Doc } from "../doc-types"

export default {
  usage: `import { Kbd } from "@/components/swank/kbd"

<Kbd keys="mod+k" />
<Kbd split keys="mod+shift+z" />`,
  api: [
    {
      component: "Kbd",
      props: [
        {
          name: "keys",
          type: "string",
          description:
            "Keys joined by a plus, such as mod+k. mod is Command on a Mac and Ctrl elsewhere. Also: ctrl, shift, alt, enter, esc, tab, space, backspace, up, down, left and right.",
        },
        { name: "split", type: "boolean", default: "false", description: "Gives each key its own cap, for lists of shortcuts." },
        { name: "...props", type: `React.ComponentProps<"kbd">`, description: "Everything a kbd takes." },
      ],
    },
  ],
} satisfies Doc
