import type { Doc } from "../doc-types"

export default {
  usage: `import { ImageCropper } from "@/components/swank/image-cropper"

<ImageCropper src={src} alt={alt} onCrop={onCrop} />`,
  api: [
    {
      component: "ImageCropper",
      props: [
        {
          name: "src",
          type: "string",
          description: "An address or an object URL. Pictures from another site need CORS headers, or the browser refuses to export them.",
        },
        { name: "alt", type: "string", description: "Required." },
        { name: "shapes", type: "CropShape[]", default: "cropShapes", description: "The frames to offer. Pass one to fix the shape." },
        { name: "outputWidth", type: "number", default: "1200", description: "Width of the result in pixels." },
        {
          name: "outputType",
          type: '"image/jpeg" | "image/png" | "image/webp"',
          default: '"image/jpeg"',
          description: "File type of the result. Round crops are always PNG, so their corners stay clear.",
        },
        { name: "onCrop", type: "(file: Blob, size: { width: number; height: number }) => void", description: "Required." },
        { name: "onCancel", type: "() => void", description: "" },
      ],
    },
  ],
} satisfies Doc
