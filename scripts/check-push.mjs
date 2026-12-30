// Run after committing and before pushing. It tests what the deploy tests, on exactly what gets pushed.
import { execSync, spawnSync } from "node:child_process"

const forgotten = execSync("git status --porcelain", { encoding: "utf8" }).trim()
if (forgotten) {
  console.error(`These changes are not in a commit, so the deploy would miss them:\n${forgotten}`)
  process.exit(1)
}
for (const command of ["npm run registry:check", "npx shadcn registry validate", "npm run build -- --logLevel warn"]) {
  if (spawnSync(command, { shell: true, stdio: "inherit" }).status !== 0) {
    console.error(`\nFailed: ${command}. The deploy would fail too.`)
    process.exit(1)
  }
}
console.log("Ready to push")
