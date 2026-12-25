// Run after the three unrecorded passes and wheel test. Timing is reported
// separately because a busy machine can affect it even without script changes.
const assert = require("node:assert/strict")
const build = process.argv[2] || "final"
const destinations = ["intro", "origins", "happy-valley", "education", "skills", "agronexus", "terrain", "caption-craft", "projects", "milestones", "next"]
const expected = [...destinations, ...destinations.slice(0, -1).reverse()]
for (const size of ["desktop", "uhd", "mobile"]) {
  const result = require("./" + build + "-" + size + "-run.json")
  assert.deepEqual(result.stops.map(s => s[0]), expected)
  for (const key of ["geometry","shifts","backsteps","errors"]) assert.deepEqual(result[key], [], size + " " + key)
  for (const name of ["portrait", "akshara", "happy-valley", "vit-block"]) {
    assert.ok(result.frames.some(([file,count,,width]) =>
      file === name + "-4k.mp4" && width === 3840 && count > 0), size + " " + name)
  }
  console.log(size, result.stats)
}
const baseline = require("./handoff-wheel.json")
for (const [index, {stats,rows}] of require("./" + build + "-wheel.json").entries()) {
  const old = baseline[index].stats
  assert.equal(stats.id, old.id)
  assert.ok(stats.peak < old.peak)
  assert.ok(Math.abs(rows.at(-1)[2] - rows[0][2]) < 0.001)
  console.log(stats.id, "peak step", old.peak, "to", stats.peak)
}
