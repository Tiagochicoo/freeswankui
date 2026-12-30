import type { Doc } from "../doc-types"

export default {
  usage: `import { VersionScrubber } from "@/components/swank/version-scrubber"

<VersionScrubber
  file="tide.js"
  versions={[
    { id: "1", agent: "Moss", time: "14:02", summary: "First version", lines: ["const cycle = 12"] },
    { id: "2", agent: "Wren", time: "14:20", summary: "More exact", lines: ["const cycle = 12.42"] },
  ]}
/>`,
  api: [
    {
      component: "VersionScrubber",
      props: [
        { name: "file", type: "string", description: "The name of the file." },
        { name: "versions", type: "FileVersion[]", description: "Every version, oldest first. What changed is worked out by comparing each one with the one before." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "FileVersion",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "time", type: "string", description: "When it was saved." },
        { name: "summary", type: "string", description: "What was changed, in a few words." },
        { name: "lines", type: "string[]", description: "The whole file, line by line." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Goes one version back or forward." },
    { keys: "Home, End", action: "Goes to the first or the last version." },
  ],
} satisfies Doc
