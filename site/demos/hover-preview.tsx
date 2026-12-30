import { HoverPreview } from "@/components/swank/hover-preview"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <p className="max-w-md pt-24 text-2xl leading-relaxed font-medium tracking-[-0.02em] text-muted-foreground">
      First the <HoverPreview {...images[0]}>dunes</HoverPreview>, then two nights by the <HoverPreview {...images[1]}>lake</HoverPreview>, and home over the <HoverPreview {...images[5]}>pass</HoverPreview> before the snow.
    </p>
  )
}
