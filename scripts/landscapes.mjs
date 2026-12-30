// Renders the sample landscapes in site/images from landscapes.glsl. Run: node scripts/landscapes.mjs
import { readFileSync, writeFileSync } from "node:fs"
import { chromium } from "playwright"

const names = ["dunes", "lake", "pines", "violet", "canyon", "winter", "fields", "bay"]
const [width, height] = [960, 1200]
const fragment = readFileSync(new URL("landscapes.glsl", import.meta.url), "utf8")

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] })
const page = await browser.newPage()
for (const [scene, name] of names.entries()) {
  const url = await page.evaluate(
    async ([fragment, width, height, scene]) => {
      const canvas = Object.assign(document.createElement("canvas"), { width, height })
      const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true })
      const program = gl.createProgram()
      const vertex = "#version 300 es\nin vec2 a; void main() { gl_Position = vec4(a, 0, 1); }"
      for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const shader = gl.createShader(type)
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
        gl.attachShader(program, shader)
      }
      gl.linkProgram(program)
      gl.useProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      gl.enableVertexAttribArray(0)
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
      gl.uniform2f(gl.getUniformLocation(program, "uSize"), width, height)
      gl.uniform1i(gl.getUniformLocation(program, "uScene"), scene)
      // A strip at a time, so the driver doesn't give up on a slow frame.
      gl.enable(gl.SCISSOR_TEST)
      for (let y = 0; y < height; y += 60) {
        gl.scissor(0, y, width, 60)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        gl.finish()
        await new Promise((next) => setTimeout(next))
      }
      return canvas.toDataURL("image/webp", 0.82)
    },
    [fragment, width, height, scene]
  )
  writeFileSync(new URL(`../site/images/${name}.webp`, import.meta.url), Buffer.from(url.split(",")[1], "base64"))
  console.log(name)
}
await browser.close()
