import type { Doc } from "../doc-types"

export default {
  usage: `import { CursorArea } from "@/components/swank/cursor-area"

<CursorArea cursor={({ over }) => <span className={over ? "size-10 rounded-full border" : "size-3 rounded-full bg-foreground"} />}>
  <a href="/work">Our work</a>
</CursorArea>`,
  api: [
    {
      component: "CursorArea",
      props: [
        { name: "cursor", type: "(state: { over: string | null; down: boolean }) => React.ReactNode", description: "Draws the cursor. over is the data-cursor value of what is under the pointer, or \"link\" for links and buttons." },
        { name: "follow", type: "number", default: "0.35", description: "How quickly it catches up. 1 sticks to the pointer." },
        { name: "hideNative", type: "boolean", default: "true", description: "Hides the system cursor inside the area. It always comes back over text fields, menus and anything with data-native-cursor." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "onMove", type: "(node: HTMLElement, x: number, y: number, dx: number, dy: number) => boolean | void", description: "Called on every frame with the position in the area and the movement since the last frame. Return true to get another frame." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
