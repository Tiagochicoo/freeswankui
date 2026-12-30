import { ModelFit } from "@/components/swank/model-fit"

export default function Demo() {
  return (
    <ModelFit
      className="w-full max-w-md"
      memory={32}
      models={[
        { name: "Pebble", size: 3 },
        { name: "Brook", size: 8 },
        { name: "Harbor", size: 24 },
        { name: "Summit", size: 49 },
        { name: "Atlas", size: 70 },
      ]}
    />
  )
}
