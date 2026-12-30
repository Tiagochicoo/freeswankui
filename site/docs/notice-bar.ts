import type { Doc } from "../doc-types"

export default {
  usage: `import { NoticeBar } from "@/components/swank/notice-bar"

<NoticeBar>...</NoticeBar>`,
  api: [
    {
      component: "NoticeBar",
      props: [
        { name: "tag", type: "React.ReactNode", description: 'A short tag, such as "New".' },
        { name: "tone", type: "Tone", default: '"violet"', description: "The color." },
        { name: "children", type: "React.ReactNode", description: "The content." },
        { name: "action", type: "React.ReactNode", description: "A control on the right of the header." },
        { name: "onClose", type: "() => void", description: "Leave it out when the notice must stay." },
      ],
    },
  ],
} satisfies Doc
