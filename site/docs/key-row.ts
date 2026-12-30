import type { Doc } from "../doc-types"

export default {
  usage: `import { KeyRow } from "@/components/swank/key-row"

<KeyRow text="hello" />`,
  api: [
    {
      component: "KeyRow",
      props: [
        { name: "text", type: "string", description: "One key per letter." },
        { name: "auto", type: "boolean", default: "true", description: "Types on its own." },
        { name: "listen", type: "boolean", default: "true", description: "Presses a key when the visitor types its letter." },
        { name: "accents", type: "number[]", default: "[]", description: "Positions of the keys that take the accent color." },
        { name: "color", type: "string", default: "\"#5b5bd6\"", description: "The accent color." },
        { name: "tray", type: "boolean", default: "true", description: "The metal tray around the keys." },
        { name: "onKeyPress", type: "(key: string, index: number) => void", description: "Runs when a key is pressed with the pointer." },
        { name: "className", type: "string", description: "The size follows the font size, so text-xl makes smaller keys." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
