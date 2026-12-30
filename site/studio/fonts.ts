import { fonts, toSiteCss, type FontId, type Theme } from "./theme.ts"

const files = import.meta.glob<string>("/node_modules/@fontsource-variable/*/files/*-{latin,latin-ext}-wght-normal.woff2", { query: "?url", import: "default", eager: true })
const ranges = {
  "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
  latin: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
}

/** A browser only downloads a font once some text uses it. */
export const faceCss = (id: FontId) =>
  (Object.keys(ranges) as (keyof typeof ranges)[])
    .map((part) => {
      const file = files[`/node_modules/@fontsource-variable/${id}/files/${id}-${part}-wght-normal.woff2`]
      return file ? `@font-face{font-family:"${fonts[id].family}";font-display:swap;font-weight:100 1000;src:url("${new URL(file, document.baseURI).href}") format("woff2");unicode-range:${ranges[part]}}` : ""
    })
    .join("")

const facesFor = (theme: Theme) => [...new Set([theme.font, theme.title])].map((id) => (id === "same" || id === "geist" ? "" : faceCss(id))).join("")
export const siteCss = (theme: Theme) => facesFor(theme) + toSiteCss(theme)
