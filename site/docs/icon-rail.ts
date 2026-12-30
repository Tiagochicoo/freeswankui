import type { Doc } from "../doc-types"

export default {
  usage: `import { IconRail } from "@/components/swank/icon-rail"

<div className="flex h-dvh">
  <IconRail
    mark={<Send />}
    active={active}
    onSelect={setActive}
    items={[
      { label: "Home", icon: <House /> },
      { label: "Inbox", icon: <Mail />, news: true },
    ]}
  >
    <SwankAvatar name="Ana Beck" />
  </IconRail>
  <main>Your page</main>
</div>`,
  when: "Four to eight places with icons people know, when the width is needed for the content. Every icon has a tooltip with its name. Use Twin Nav if each place has pages of its own, and App Shell if names should always be visible.",
  api: [
    {
      component: "IconRail",
      props: [
        { name: "mark", type: `React.ReactNode`, description: "Sits at the top, usually a logo." },
        { name: "items", type: `RailItem[]`, description: "The places, in order." },
        { name: "active", type: `string`, description: "Label of the current place." },
        { name: "onSelect", type: `(label: string) => void`, description: "Called with the label of the pressed icon." },
        { name: "children", type: `React.ReactNode`, description: "Sits at the bottom, such as settings and an avatar." },
        { name: "label", type: `string`, default: `"Main"`, description: "Names the rail for screen readers." },
        { name: "className", type: `string`, description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "RailItem",
      props: [
        { name: "label", type: `string`, description: "The name, shown in the tooltip. It must be unique in the rail." },
        { name: "icon", type: `React.ReactNode`, description: "An icon of 16px." },
        { name: "news", type: `boolean`, description: "A blue dot for something new. Screen readers hear it too." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the icons and shows the tooltip." },
    { keys: "Enter, Space", action: "Opens the place." },
  ],
} satisfies Doc
