import type { Doc } from "../doc-types"

export default {
  usage: `import { NoticeBar } from "@/components/swank/notice-bar"

<NoticeBar tag="New" open={open} onClose={() => setOpen(false)}>
  <strong>Shared folders are here.</strong> Try one with your team.
</NoticeBar>`,
  examples: [
    { file: "attached", title: "Attached", description: "Pass a card or a composer as attachTo and the notice tucks behind its top edge. What's inside the card stays when the notice closes." },
    { file: "tones", title: "Tones and icons", description: "An icon says less than a tag and takes less room." },
  ],
  api: [
    {
      component: "NoticeBar",
      props: [
        { name: "children", type: "React.ReactNode", description: "The message. Put the main point in a strong element." },
        { name: "tag", type: "React.ReactNode", description: 'A short tag, such as "New".' },
        { name: "icon", type: "React.ReactNode", description: "An icon in the color of the tone, in place of a tag." },
        { name: "tone", type: "Tone", description: "The color of the tag, the icon or the attached notice. Violet, or gray when attached." },
        { name: "action", type: "React.ReactNode | { label: string; onClick: () => void }", description: "Your own button, or a label and a handler for a plain link after the message." },
        { name: "onClose", type: "() => void", description: "Adds the close button. Leave it out when the notice must stay." },
        { name: "open", type: "boolean", default: "true", description: "Set it to false to fold the notice away." },
        { name: "attachTo", type: "React.ReactNode", description: "The card the notice sits behind." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
