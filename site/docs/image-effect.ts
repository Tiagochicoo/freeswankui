import type { Doc } from "../doc-types"

export default {
  usage: `import { ImageEffect } from "@/components/swank/image-effect"

<ImageEffect src="/photo.jpg" alt="The bay" className="h-80 rounded-2xl" fragment={fragment} />`,
  api: [
    {
      component: "ImageEffect",
      props: [
        { name: "src", type: "string", description: "The picture. Files on another domain need CORS headers." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "fragment", type: "string", description: "GLSL that defines vec4 draw(vec2 uv, vec2 p). Read the picture with photo(uImageA, uRatioA, uv)." },
        { name: "next", type: "string", description: "A second picture, for uImageB." },
        { name: "uniforms", type: "Record<string, number>", description: "Your own float uniforms." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
