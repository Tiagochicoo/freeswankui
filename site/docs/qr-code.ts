import type { Doc } from "../doc-types"

export default {
  usage: `import { QrCode } from "@/components/swank/qr-code"

<QrCode value={value} label={label} />`,
  api: [
    {
      component: "QrCode",
      props: [
        { name: "value", type: "string", description: "What a phone reads, usually a full link." },
        { name: "label", type: "string", description: 'What the code is for, such as "Link to the menu".' },
        { name: "size", type: "number", default: "200", description: "Width and height in pixels, with the white edge scanners need." },
        { name: "look", type: '"round" | "square"', default: '"round"', description: "" },
        { name: "color", type: "string", default: '"#0a0a0a"', description: "Color of the squares. Keep it dark, or phones can't read it." },
        {
          name: "logo",
          type: "React.ReactNode",
          description: "Shown in the middle. The code repeats more of itself to make up for what the logo hides.",
        },
        { name: "downloads", type: "boolean", description: "Adds buttons to save the code. The logo is not part of the file." },
      ],
    },
  ],
} satisfies Doc
