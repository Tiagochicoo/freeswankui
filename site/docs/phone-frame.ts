import type { Doc } from "../doc-types"

export default {
  usage: `import { PhoneFrame } from "@/components/swank/phone-frame"

<PhoneFrame turn={-24} finish="glacier">
  <img src="/screen.png" alt="The inbox" />
</PhoneFrame>`,
  examples: [
    { file: "live", title: "A live page", description: "Anything can go on the screen, and it keeps working. Buttons take clicks and text stays sharp." },
    { file: "image", title: "A screenshot, and the back", description: "An image or a video fills the screen. Turn the phone past 90 degrees to show its back." },
  ],
  api: [
    {
      component: "PhoneFrame",
      props: [
        { name: "turn", type: "number", default: "0", description: "Degrees it is turned to the side at rest. 180 shows the back." },
        { name: "tilt", type: "number", default: "4", description: "Degrees it leans back at rest." },
        { name: "roll", type: "number", default: "0", description: "Degrees it is rolled to the side at rest." },
        { name: "finish", type: `"black" | "silver" | "glacier" | "burgundy" | string`, default: `"black"`, description: "The color of the body. Any CSS color works too." },
        { name: "screenWidth", type: "number", description: "Lays the screen out at this width in pixels and scales it to fit. Use 402 to show a real mobile page." },
        { name: "time", type: "string", description: "Adds a status bar with this time, in the text color of the phone." },
        { name: "interactive", type: "boolean", default: "true", description: "Leans toward the pointer, and turns when dragged or with the arrow keys." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes. Set the width and the height follows." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Turns the phone by 45 degrees." },
    { keys: "Home, Esc", action: "Turns it back to where it started." },
  ],
} satisfies Doc
