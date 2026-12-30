import type { Doc } from "../doc-types"

export default {
  usage: `import { TwinNav } from "@/components/swank/twin-nav"

<TwinNav
  mark={<Hexagon />}
  active={active}
  onSelect={setActive}
  areas={[
    {
      id: "hives",
      label: "Hives",
      icon: <Warehouse />,
      groups: [{ items: [{ id: "all", label: "All hives", meta: "12" }] }],
    },
  ]}
/>`,
  when: "Apps with three to seven large areas that each have pages of their own. With fewer pages, use Icon Rail alone or App Shell.",
  api: [
    {
      component: "TwinNav",
      props: [
        { name: "mark", type: `React.ReactNode`, description: "The logo at the top of the rail." },
        { name: "areas", type: `TwinArea[]`, description: "The icons in the rail, each with its panel." },
        { name: "active", type: `string`, description: "Id of the current page. Its area opens by itself." },
        { name: "onSelect", type: `(id: string) => void`, description: "Called with the id of the pressed page." },
        { name: "children", type: `React.ReactNode`, description: "The bottom of the rail, such as an avatar." },
        { name: "className", type: `string`, description: "Extra classes for the outer element. Use h-full to fill the window." },
      ],
    },
    {
      component: "TwinArea",
      props: [
        { name: "id", type: `string`, description: "Must be unique among the areas." },
        { name: "label", type: `string`, description: "The title of the panel, and the tooltip of the icon." },
        { name: "icon", type: `React.ReactNode`, description: "An icon of 20px." },
        { name: "dot", type: `boolean`, description: "A red dot for something new." },
        { name: "groups", type: `{ label?: string; items: { id: string; label: string; meta?: string; color?: string }[] }[]`, description: "The pages. A group with a label can fold." },
        { name: "action", type: `{ label: string; onSelect: () => void }`, description: "A button at the bottom of the panel." },
      ],
    },
  ],
  keyboard: [
    { keys: "Up, Down", action: "Move along the rail and change the panel." },
    { keys: "Home, End", action: "Go to the first or the last area." },
    { keys: "Tab", action: "Goes from the rail into the panel." },
    { keys: "Enter, Space", action: "On the current area, hides or shows the panel." },
  ],
} satisfies Doc
