import type { Doc } from "../doc-types"

export default {
  usage: `import { Carousel } from "@/components/swank/carousel"

<Carousel label="Reviews" slideClassName="basis-full sm:basis-1/2">
  <article>First</article>
  <article>Second</article>
</Carousel>`,
  api: [
    {
      component: "Carousel",
      props: [
        { name: "children", type: "React.ReactNode", description: "One element per slide." },
        { name: "label", type: "string", description: "Names the carousel for screen readers." },
        { name: "slideClassName", type: "string", default: "\"basis-full\"", description: "The width of a slide, such as basis-1/2." },
        { name: "auto", type: "number", description: "Milliseconds between steps. It waits under the pointer and while focused." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
