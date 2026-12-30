import type { Doc } from "../doc-types"

export default {
  usage: `import { ShopNav } from "@/components/swank/shop-nav"

<ShopNav
  shop={{ name: "Pip & Peel", note: "Open until six", open: true }}
  items={[{ id: "orders", label: "Orders", icon: <ShoppingBasket />, badge: "6 new" }]}
  active={active}
  onSelect={setActive}
  suggestions={["Who has not paid yet?"]}
  onAsk={(question) => askYourModel(question)}
/>`,
  when: "Dashboards where a question is often quicker than finding the page. The answers stay when someone switches sides.",
  api: [
    {
      component: "ShopNav",
      props: [
        { name: "shop", type: `{ name: string; note: string; open: boolean; mark?: React.ReactNode; tint?: string }`, description: "The top row. open colors the dot. tint is a background class for the mark." },
        { name: "items", type: `ShopNavItem[]`, description: "The pages." },
        { name: "active", type: `string`, description: "Id of the current page or subpage." },
        { name: "onSelect", type: `(id: string) => void`, description: "Called with the id of the pressed page." },
        { name: "suggestions", type: `string[]`, description: "Questions to start with." },
        { name: "onAsk", type: `(question: string) => Promise<string>`, description: "Resolve with the answer. If it fails, a line offers to ask again." },
        { name: "children", type: `React.ReactNode`, description: "Sits under the pages, such as a number for today." },
        { name: "className", type: `string`, description: "Extra classes for the outer element. Use h-full to fill the window." },
      ],
    },
    {
      component: "ShopNavItem",
      props: [
        { name: "id", type: `string`, description: "Must be unique in the sidebar." },
        { name: "label", type: `string`, description: "The text." },
        { name: "icon", type: `React.ReactNode`, description: "An icon of 18px." },
        { name: "badge", type: `string`, description: "A small tag at the end." },
        { name: "items", type: `{ id: string; label: string }[]`, description: "Subpages. They show while the page or one of them is current." },
      ],
    },
  ],
  keyboard: [
    { keys: "Left, Right", action: "Switch between the pages and the questions." },
    { keys: "Tab", action: "Moves through the pages." },
    { keys: "Enter", action: "Opens a page, or sends the question." },
  ],
} satisfies Doc
