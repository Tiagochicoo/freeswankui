import type { Doc } from "../doc-types"

export default {
  usage: `import { EmojiPicker } from "@/components/swank/emoji-picker"

<EmojiPicker onSelect={onSelect} />`,
  api: [
    {
      component: "EmojiPicker",
      props: [
        { name: "onSelect", type: "(emoji: string) => void", description: "Called with the item the person picks." },
        { name: "recent", type: "string[]", description: "Emojis used before, newest first. They fill the first row." },
        { name: "tone", type: "number", description: "0 is no tone, 1 is the lightest and 5 the darkest." },
        { name: "onToneChange", type: "(tone: number) => void", description: "" },
        { name: "autoFocus", type: "boolean", description: "Puts the keyboard in the search field right away." },
      ],
    },
  ],
} satisfies Doc
