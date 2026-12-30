import type { Doc } from "../doc-types"

export default {
  usage: `import { FolderNav } from "@/components/swank/folder-nav"

<FolderNav
  workspaces={[{ name: "Night Garden", note: "14 people", mark: <MoonStar />, tint: "bg-indigo-600" }]}
  workspace="Night Garden"
  onWorkspaceChange={setWorkspace}
  links={[{ id: "today", label: "Tonight", icon: <Sunset />, count: 4 }]}
  tree={[{ id: "beds", label: "Beds", items: [{ id: "moon", label: "Moonflower" }] }]}
  onTreeChange={setTree}
  active={active}
  onSelect={setActive}
/>`,
  when: "Apps where people make and name their own things, such as notes, files or projects. If the places are fixed, App Shell or Desk Nav is simpler.",
  api: [
    {
      component: "FolderNav",
      props: [
        { name: "workspaces", type: `{ name: string; note: string; mark: React.ReactNode; tint: string }[]`, description: "What the menu at the top switches between. tint is a background class for the mark." },
        { name: "workspace", type: `string`, description: "Name of the current workspace." },
        { name: "onWorkspaceChange", type: `(name: string) => void`, description: "Called with the picked name." },
        { name: "links", type: `FolderNode[]`, description: "Fixed pages above the folders." },
        { name: "tree", type: `FolderNode[]`, description: "The folders and what is in them." },
        { name: "onTreeChange", type: `(tree: FolderNode[]) => void`, description: "Called with the whole new tree after someone adds an item." },
        { name: "active", type: `string`, description: "Id of the current page." },
        { name: "onSelect", type: `(id: string) => void`, description: "Called with the id of the pressed page, or of a new one." },
        { name: "children", type: `React.ReactNode`, description: "Sits at the bottom." },
        { name: "className", type: `string`, description: "Extra classes for the outer element. Use h-full to fill the window." },
      ],
    },
    {
      component: "FolderNode",
      props: [
        { name: "id", type: `string`, description: "Must be unique in the whole tree." },
        { name: "label", type: `string`, description: "The name. The filter looks at this." },
        { name: "icon", type: `React.ReactNode`, description: "Replaces the folder or the page icon." },
        { name: "count", type: `number`, description: "A number at the end of the row." },
        { name: "items", type: `FolderNode[]`, description: "Makes it a folder. It can be empty." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the rows. On a folder, the next stop is its plus." },
    { keys: "Enter, Space", action: "Opens a page, or folds a folder." },
    { keys: "Enter", action: "Saves the name of a new item." },
    { keys: "Escape", action: "Drops the new item, or clears the filter." },
  ],
} satisfies Doc
