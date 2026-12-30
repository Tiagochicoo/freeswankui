import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasStage } from "@/components/swank/canvas-stage"

<div className="relative h-60">
  <CanvasStage
    create={() => ({ ctx, width, height, time, color }) => {
      ctx.fillStyle = color
      ctx.fillRect(0, height / 2, width * (0.5 + 0.5 * Math.sin(time)), 2)
    }}
  />
</div>`,
  api: [
    {
      component: "CanvasStage",
      props: [
        { name: "create", type: "() => (frame: Frame) => void", description: "Runs once per mount and returns the function that draws each frame. Keep your state inside it." },
        { name: "maxPixels", type: "number", default: "2000000", description: "The most pixels it draws. Larger boxes are drawn smaller and scaled up." },
        { name: "stillAt", type: "number", default: "6", description: "The time in seconds shown when the visitor prefers reduced motion." },
        { name: "...props", type: "React.ComponentProps<\"canvas\">", description: "Everything else a canvas takes." },
      ],
    },
  ],
} satisfies Doc
