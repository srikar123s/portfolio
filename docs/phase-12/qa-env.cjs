const fs = require("node:fs")
const os = require("node:os")
const path = require("node:path")

function resolveQaTools() {
  const candidates = []
  if (process.env.QA_TOOLS) candidates.push(path.resolve(process.env.QA_TOOLS))
  const localTmp = path.resolve(".tmp-phase9/tools/node_modules")
  if (fs.existsSync(localTmp)) candidates.push(localTmp)
  return candidates
}

function loadPlaywright() {
  for (const dir of resolveQaTools()) {
    const pw = path.join(dir, "playwright")
    if (fs.existsSync(pw)) return require(pw)
  }
  try {
    return require("playwright")
  } catch {
    throw new Error(
      "Playwright is not installed. Run `npm install --no-save playwright` or set QA_TOOLS=<path-to-node_modules>.",
    )
  }
}

function resolveAxePath() {
  for (const dir of resolveQaTools()) {
    const axe = path.join(dir, "axe-core/axe.min.js")
    if (fs.existsSync(axe)) return axe
  }
  try {
    return require.resolve("axe-core/axe.min.js")
  } catch {
    throw new Error(
      "axe-core is not installed. Run `npm install --no-save axe-core` or set QA_TOOLS=<path-to-node_modules>.",
    )
  }
}

function configureBrowsersPath() {
  if (process.env.PLAYWRIGHT_BROWSERS_PATH) return
  const localBrowsers = path.resolve(".tmp-phase9/browsers")
  if (fs.existsSync(localBrowsers)) {
    process.env.PLAYWRIGHT_BROWSERS_PATH = localBrowsers
  }
}

const defaultBuildDir = process.env.QA_BUILD || "dist"
const defaultOutputDir =
  process.env.QA_OUTPUT || path.join(os.tmpdir(), "portfolio-qa")

module.exports = {
  loadPlaywright,
  resolveAxePath,
  configureBrowsersPath,
  defaultBuildDir,
  defaultOutputDir,
}
