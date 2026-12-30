import type { Doc } from "../doc-types"

export default {
  usage: `import { DeskNav } from "@/components/swank/desk-nav"

<DeskNav
  title="Longwave"
  active={active}
  onSelect={setActive}
  onCreate={create}
  user={{ name: "Julia Stone", note: "On air until four" }}
  sections={[{ items: [{ id: "in", label: "Listener mail", icon: <Inbox />, key: "m", unread: 7 }] }]}
/>`,
  when: "Tools that people have open all day and want to run from the keyboard. The shortcuts rest while someone types or a dialog is open.",
  api: [
    {
      component: "DeskNav",
      props: [
        { name: "title", type: `React.ReactNode`, description: "The name at the top, with or without an icon." },
        { name: "sections", type: `{ label?: string; items: DeskLink[] }[]`, description: "Groups of links." },
        { name: "active", type: `string`, description: "Id of the current page." },
        { name: "onSelect", type: `(id: string) => void`, description: "Called by a press and by a shortcut." },
        { name: "onCreate", type: `() => void`, description: "Adds the button at the top. The C key runs it too." },
        { name: "createLabel", type: `string`, default: `"New"`, description: "The text on that button." },
        { name: "user", type: `{ name: string; note: string }`, description: "The person at the bottom." },
        { name: "defaultSlim", type: `boolean`, default: `false`, description: "Starts with icons only." },
        { name: "onSlimChange", type: `(slim: boolean) => void`, description: "Called when it gets slim or wide, so you can remember it." },
        { name: "className", type: `string`, description: "Extra classes for the outer element. Use h-full to fill the window." },
      ],
    },
    {
      component: "DeskLink",
      props: [
        { name: "id", type: `string`, description: "Must be unique in the sidebar." },
        { name: "label", type: `string`, description: "The text. In the slim mode it is the tooltip." },
        { name: "icon", type: `React.ReactNode`, description: "An icon of 18px." },
        { name: "key", type: `string`, description: "One letter. G and then this letter opens the page." },
        { name: "unread", type: `number`, description: "A count, or a dot in the slim mode." },
      ],
    },
  ],
  keyboard: [
    { keys: "G, then a letter", action: "Opens the page with that letter. The letters show after G." },
    { keys: "C", action: "Runs the quick action." },
    { keys: "Tab, Enter", action: "Move through the links and open one." },
  ],
} satisfies Doc
