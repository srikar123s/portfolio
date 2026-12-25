// Run against the production output. Preserve raw failures for diagnosis.
const { spawnSync } = require("node:child_process")
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict")
const { defaultBuildDir, defaultOutputDir } = require("./qa-env.cjs")
const env = {
  ...process.env,
  QA_BUILD: defaultBuildDir,
  QA_OUTPUT: defaultOutputDir,
}
const read = (name) =>
  JSON.parse(fs.readFileSync(path.join(env.QA_OUTPUT, name + ".json")))
const stages =
  process.argv.length > 2
    ? process.argv.slice(2)
    : ["verify", "reflow", "viewports", "visual", "axe", "engines", "measure"]
for (const stage of stages) {
  const script = ["verify", "reflow", "viewports"].includes(stage)
    ? ["docs/phase-12/" + stage + ".cjs"]
    : ["docs/phase-9/audit.cjs", stage]
  console.log("Running", stage)
  const run = spawnSync(process.execPath, script, {
    env,
    stdio: "inherit",
    windowsHide: true,
  })
  try {
    assert.equal(run.status, 0)
    if (stage === "visual") {
      const r = read(stage).result
      assert.deepEqual(r.errors, [])
      assert.equal(r.routes.cases.length, 15)
      assert.ok(r.chunkRecovered)
      for (const row of Object.values(r.sizes))
        assert.deepEqual(row.overflows, [])
      for (const [name, row] of Object.entries(r.cuts))
        for (const key of ["shot", "style", "y"]) {
          assert.equal(
            row.forward[key],
            row.reverse[key],
            name + " reverse " + key,
          )
          assert.equal(row.forward[key], row.jump[key], name + " jump " + key)
        }
    } else if (stage === "axe") {
      for (const [route, issues] of Object.entries(read(stage).result))
        assert.deepEqual(issues, [], route)
    } else if (stage === "engines") {
      for (const [engine, result] of Object.entries(read(stage))) {
        assert.ok(!result.failure, result.failure)
        assert.deepEqual(result.errors, [], engine)
      }
    }
    console.log("Passed", stage)
  } catch (e) {
    console.error(stage, e)
    process.exitCode = 1
  }
}
