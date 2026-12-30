import * as React from "react"

import { ImageCropper } from "@/components/swank/image-cropper"

import photo from "../clip.webp"

export default function Demo() {
  const [result, setResult] = React.useState<string>()
  return (
    <div className="relative w-full max-w-xl">
      <ImageCropper src={photo} alt="Lake under the mountains" outputWidth={480} onCrop={(file) => setResult(URL.createObjectURL(file))} />
      {result && (
        <button
          type="button"
          aria-label="Remove the result"
          onClick={() => setResult(undefined)}
          className="absolute top-3 right-3 cursor-pointer rounded-xl bg-popover p-1.5 shadow-xl ring-1 ring-foreground/10 transition-[scale,opacity] duration-300 starting:scale-75 starting:opacity-0"
        >
          <img src={result} alt="Your crop" className="max-h-20 max-w-24" />
        </button>
      )}
    </div>
  )
}
