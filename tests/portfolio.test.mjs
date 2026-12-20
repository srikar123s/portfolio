import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import { after, test } from "node:test"
import { createServer } from "vite"

const vite = await createServer({ server: { middlewareMode: true, ws: false } })
after(() => vite.close())

test("the closing camera carries one landscape through the doorway and settles", async () => {
  const { closingCameraAt } = await vite.ssrLoadModule(
    "/src/journey/closingCamera.ts",
  )
  const positions = [0, 0.2, 0.35, 0.5, 0.65, 0.78, 0.86, 1]
  const forward = positions.map(closingCameraAt)
  assert.deepEqual(
    positions.toReversed().map(closingCameraAt).reverse(),
    forward,
  )
  assert.equal(forward[0].shot, "gallery")
  assert.equal(forward[3].shot, "threshold")
  assert.equal(forward.at(-1).shot, "horizon")
  assert.deepEqual(closingCameraAt(0.78).edge, {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  })
  assert.deepEqual(closingCameraAt(2), closingCameraAt(1))
  for (const pose of forward) {
    assert.ok(Math.abs(pose.skyY + pose.skyScale * 0.4 - 0.4) < 0.011)
  }
  for (const asset of [
    "closing-gallery",
    "closing-horizon",
    "closing-gallery-small",
    "closing-horizon-small",
  ])
    await access("public/journey/" + asset + ".webp")
})

test("Caption Craft aligns both screens and labels the provenance of the example", async () => {
  const { captionCameraAt, laptopPlane } = await vite.ssrLoadModule(
    "/src/journey/captionCamera.ts",
  )
  const { monitorPlane } = await vite.ssrLoadModule(
    "/src/journey/creatorCamera.ts",
  )
  const { captionSample } = await vite.ssrLoadModule(
    "/src/data/captionCraft.ts",
  )
  const { projectsData } = await vite.ssrLoadModule(
    "/src/data/projectsData.tsx",
  )
  const poses = [0, 0.3, 0.46, 0.5, 0.53, 0.8, 1]
  assert.deepEqual(
    poses.map(captionCameraAt),
    poses.toReversed().map(captionCameraAt).reverse(),
  )
  for (const [plane, pose] of [
    [laptopPlane, captionCameraAt(0.46).room],
    [monitorPlane, captionCameraAt(0.53).workspace],
  ]) {
    assert.ok(Math.abs(plane.width * pose.scale - 0.84) < 0.00001)
    assert.ok(
      Math.abs(
        0.5 + pose.x + (plane.left + plane.width / 2 - 0.5) * pose.scale - 0.5,
      ) < 0.00001,
    )
    assert.ok(
      Math.abs(0.5 + pose.y + (plane.top - 0.5) * pose.scale - 0.15) < 0.00001,
    )
  }
  assert.equal(captionCameraAt(1).workspace.scale, 1)
  assert.equal(captionCameraAt(0.46).cut, false)
  assert.equal(captionCameraAt(0.53).cut, true)
  assert.ok(captionSample.transcript.includes(captionSample.fields[3].value))
  const caption = projectsData.find(({ id }) => id === "caption-craft")
  assert.deepEqual(caption.results, [])
  assert.equal(caption.liveUrl, undefined)
  assert.match(caption.evaluation, /synthetic.*hand-prepared/i)
  assert.equal(caption.evidenceLinks[0].path, "/journey#caption-process")
  for (const file of [
    "recording-room.webp",
    "recording-room-small.webp",
    "caption-sample.wav",
  ]) {
    await access("public/journey/" + file)
  }
})

test("terrain layers use a common crop and the research status stays distinct from approval", async () => {
  const { terrainBlendAt } = await vite.ssrLoadModule(
    "/src/journey/terrainCamera.ts",
  )
  const { default: maps } = await vite.ssrLoadModule(
    "/src/data/terrainMaps.json",
  )
  const { projectsData } = await vite.ssrLoadModule(
    "/src/data/projectsData.tsx",
  )
  const sequence = [100, 200, 255, 300, 350]
  const blend = (scroll) => terrainBlendAt(scroll, 100, 300, 250)
  assert.deepEqual(sequence.map(blend), [0, 0, 0.5, 1, 1])
  assert.deepEqual(
    sequence.toReversed().map(blend).reverse(),
    sequence.map(blend),
  )
  assert.equal(maps.crs, "EPSG:32643")
  assert.deepEqual(
    maps.layers.map(({ id }) => id),
    ["elevation", "rainfall", "flow", "risk"],
  )
  for (const layer of maps.layers) {
    assert.ok(layer.coverage > 0 && layer.coverage <= maps.width * maps.height)
    assert.equal(layer.legend.length, 5)
    await access("public/journey/terrain-" + layer.id + ".webp")
  }
  const twin = projectsData.find(
    ({ id }) => id === "multi-hazard-prediction-system",
  )
  assert.equal(
    twin.academicMeta.patentStatus,
    "Published Indian patent application",
  )
  assert.deepEqual(twin.results, [])
  assert.equal(twin.evidenceLinks[0].path, "/journey#terrain-layers")
})

test("AgroNexus reuses the monitor geometry and publishes scoped evaluation evidence", async () => {
  const { agroHandoffAt, fieldInset } = await vite.ssrLoadModule(
    "/src/journey/agroCamera.ts",
  )
  const { creatorCameraAt, monitorPlane } = await vite.ssrLoadModule(
    "/src/journey/creatorCamera.ts",
  )
  const { projectsData } = await vite.ssrLoadModule(
    "/src/data/projectsData.tsx",
  )
  const entry = agroHandoffAt(0)
  const monitor = creatorCameraAt(1)
  assert.deepEqual([entry.scale, entry.x, entry.y], [
    monitor.scale,
    monitor.x,
    monitor.y,
  ])
  const field = agroHandoffAt(1)
  assert.equal(field.scale * monitorPlane.width, 1)
  assert.equal(field.inset, fieldInset)
  assert.ok(
    Math.abs(field.scale * monitorPlane.height + (2 * field.inset) / 100 - 1) <
      0.00001,
  )
  const project = projectsData.find(({ id }) => id === "agronexus-ai")
  assert.deepEqual(project.results, [])
  assert.match(project.evaluation, /synthetic/)
  assert.match(project.challenges, /price forecasting is planned/i)
  assert.equal(project.liveUrl, undefined)
})

test("creator skills point to published case studies and the monitor pose is reversible", async () => {
  const { workspaceSkills } = await vite.ssrLoadModule(
    "/src/data/workspaceSkills.ts",
  )
  const { getProjectSummary } = await vite.ssrLoadModule(
    "/src/data/projectCatalog.ts",
  )
  const { creatorCameraAt, monitorPlane } = await vite.ssrLoadModule(
    "/src/journey/creatorCamera.ts",
  )
  assert.equal(new Set(workspaceSkills.map((skill) => skill.id)).size, 3)
  for (const skill of workspaceSkills) {
    assert.equal(getProjectSummary(skill.projectId).id, skill.projectId)
    assert.ok(skill.summary && skill.detail)
  }
  const { scale, x, y } = creatorCameraAt(1)
  assert.ok(Math.abs(scale * monitorPlane.width - 0.92) < 0.0001)
  assert.ok(
    Math.abs(
      0.5 +
        x +
        (monitorPlane.left + monitorPlane.width / 2 - 0.5) * scale -
        0.5,
    ) < 0.0001,
  )
  assert.ok(
    Math.abs(
      0.5 +
        y +
        (monitorPlane.top + monitorPlane.height / 2 - 0.5) * scale -
        0.5,
    ) < 0.0001,
  )
  const positions = [0, 0.25, 0.66, 1]
  assert.deepEqual(
    positions.toReversed().map(creatorCameraAt).reverse(),
    positions.map(creatorCameraAt),
  )
  assert.deepEqual(creatorCameraAt(-2), creatorCameraAt(0))
  assert.deepEqual(creatorCameraAt(2), creatorCameraAt(1))
})

test("the education record is chronological and the jamb crossing is reversible", async () => {
  const { academicTimeline } = await vite.ssrLoadModule("/src/data/profile.ts")
  const { educationCameraAt } = await vite.ssrLoadModule(
    "/src/journey/educationCamera.ts",
  )
  assert.deepEqual(
    academicTimeline.map(({ id, role }) => [id, role]),
    [
      ["akshara", "Class X"],
      ["happy-valley", "Class XII"],
      ["vit-vellore", "Integrated M.Tech in Computer Science and Engineering"],
    ],
  )
  assert.deepEqual(
    academicTimeline.map(({ aggregate }) => aggregate),
    ["80%", "90.4%", undefined],
  )
  const positions = [0, 1, 2, 2.5, 2.65, 3, 4, 5]
  const forward = positions.map(educationCameraAt)
  assert.deepEqual(
    positions.toReversed().map(educationCameraAt).reverse(),
    forward,
  )
  assert.deepEqual([5, 0, 2.65].map(educationCameraAt), [
    forward[7],
    forward[0],
    forward[4],
  ])
  assert.equal(forward[3].shot, "column")
  assert.ok(forward[4].edge < forward[3].edge)
  assert.equal(forward[5].shot, "university")
  assert.equal(forward[6].shot, "library")
})

test("the opening camera selects the same registered frame in either direction and on jumps", async () => {
  const { cameraAt, desk, opening } = await vite.ssrLoadModule(
    "/src/journey/camera.ts",
  )
  for (const width of [540, 776, 850]) {
    const height = Math.round(width / 1.579)
    const at = (p) => cameraAt(p, width, height)
    const sequence = [0, 0.23, 0.55, 0.78, 0.93, 1]
    const forward = sequence.map(at)
    assert.deepEqual(sequence.toReversed().map(at).reverse(), forward)
    assert.deepEqual([1, 0, 1].map(at), [
      forward.at(-1),
      forward[0],
      forward.at(-1),
    ])
    assert.deepEqual(at(-1), at(0))
    assert.deepEqual(at(10), at(1))
    for (let i = 0; i <= 100; i++) {
      const c = at(i / 100)
      assert.ok(c.x <= 1 && c.y <= 1)
      assert.ok(
        c.x + c.scale * desk.width >= width - 1 &&
          c.y + c.scale * desk.height >= height - 1,
      )
    }
    const reveal = at(1)
    assert.ok(
      reveal.x + opening.x * reveal.scale <= 0 &&
        reveal.y + opening.y * reveal.scale <= 0,
    )
    assert.ok(reveal.x + (opening.x + opening.width) * reveal.scale >= width)
    assert.ok(reveal.y + (opening.y + opening.height) * reveal.scale >= height)
    assert.equal(reveal.paperOpacity, 1)
    assert.equal(at(0).matOpacity, 0)
  }
})

test("the collection preserves original dossiers, verified additions and flagship order", async () => {
  const { projectCatalog, flagshipProjects, filterProjects } =
    await vite.ssrLoadModule("/src/data/projectCatalog.ts")
  const { projectsData } = await vite.ssrLoadModule(
    "/src/data/projectsData.tsx",
  )
  const expected = [
    "agronexus-ai",
    "multi-hazard-prediction-system",
    "caption-craft",
    "crop-connect-v1",
    "smart-heal",
    "crop-yield-predictor",
    "anonymous-ephemeral-chat",
    "lossless-image-compression",
    "webstore-ar-vr",
    "studymate",
    "adaptive-layout-engine",
    "hardware-shop-os",
    "chronowidget",
    "content-verse",
    "crop-connect-html",
  ]
  assert.deepEqual(
    projectCatalog.map(({ id }) => id),
    expected,
  )
  assert.deepEqual(
    projectsData.map(({ id }) => id),
    expected,
  )
  assert.deepEqual(
    flagshipProjects.map(({ id }) => id),
    expected.slice(0, 3),
  )
  assert.deepEqual(
    flagshipProjects.map(({ anchor }) => anchor),
    ["agronexus", "terrain", "caption-craft"],
  )
  assert.equal(
    new Set(projectCatalog.map(({ number }) => number)).size,
    expected.length,
  )
  for (const [index, project] of projectsData.entries()) {
    const summary = projectCatalog[index]
    assert.equal(project.title, summary.title)
    assert.equal(new URL(project.githubUrl).protocol, "https:")
    if (project.liveUrl)
      assert.equal(new URL(project.liveUrl).protocol, "https:")
    assert.ok(
      summary.summary &&
        project.architecture.steps.length &&
        project.overview &&
        project.contribution &&
        project.challenges &&
        project.evaluation,
    )
    assert.deepEqual(project.results, [])
  }
  assert.equal(
    filterProjects(projectCatalog, "all", "").length,
    expected.length,
  )
  assert.deepEqual(
    ["ai", "research", "sde"].map(
      (category) => filterProjects(projectCatalog, category, "").length,
    ),
    [4, 2, 9],
  )
  assert.equal(
    filterProjects(projectCatalog, "all", " CAPTION ")[0].id,
    "caption-craft",
  )
  assert.equal(filterProjects(projectCatalog, "research", "caption").length, 0)
})

test("project search handles accented text, multiple fields and shareable filter URLs", async () => {
  const { projectCatalog, filterProjects } = await vite.ssrLoadModule(
    "/src/data/projectCatalog.ts",
  )
  const { projectFilterSuffix, readProjectFilters } = await vite.ssrLoadModule(
    "/src/data/projectFilters.ts",
  )
  assert.deepEqual(
    filterProjects(projectCatalog, "research", "Western Gháts FASTAPI").map(
      ({ id }) => id,
    ),
    ["multi-hazard-prediction-system"],
  )
  assert.deepEqual(
    filterProjects(projectCatalog, "sde", "rate history flutter").map(
      ({ id }) => id,
    ),
    ["hardware-shop-os"],
  )
  assert.deepEqual(
    filterProjects(projectCatalog, "all", "not-a-real-project"),
    [],
  )
  const filters = readProjectFilters("?category=sde&q=R%26D+%2B+AR&ignored=1")
  assert.deepEqual(filters, { category: "sde", query: "R&D + AR" })
  assert.equal(projectFilterSuffix(filters), "?q=R%26D+%2B+AR&category=sde")
  assert.deepEqual(readProjectFilters("?category=invalid"), {
    category: "all",
    query: "",
  })
  assert.equal(projectFilterSuffix({ category: "all", query: "   " }), "")
})

test("publication and public profile retain audited dates and local PDF targets", async () => {
  const { mailto, publication, resumePath, certifications, skillDomains } =
    await vite.ssrLoadModule("/src/data/profile.ts")
  const { projectsData } = await vite.ssrLoadModule(
    "/src/data/projectsData.tsx",
  )
  const hazard = projectsData.find(
    ({ id }) => id === "multi-hazard-prediction-system",
  )
  assert.equal(publication.filed, "May 24, 2026")
  assert.equal(publication.publicationNumber, "IN202641065384 A1")
  assert.equal(publication.journalIssue, "23/2026")
  assert.match(publication.statusDetail, /grant status have not been verified/)
  assert.equal(hazard.academicMeta.publicationDate, "June 5, 2026")
  assert.match(hazard.academicMeta.patentStatus, /published.*application/i)
  assert.ok(mailto.startsWith("mailto:"))
  assert.equal(certifications.length, 4)
  assert.ok(
    certifications.every(
      ({ id, url }) =>
        id &&
        [
          "learn.microsoft.com",
          "academy.qualcomm.com",
          "www.netacad.com",
        ].includes(new URL(url).hostname),
    ),
  )
  assert.equal(skillDomains.flatMap(({ skills }) => skills).length, 24)
  for (const path of [
    resumePath,
    publication.document,
    "/multi hazard.pdf",
    "/Multi-Hazard-Patent-Report.pdf",
    "/evidence/publication-excerpt.webp",
  ])
    await access("public" + path)
})

test("phase routing handles direct paths, a preview base, invalid URLs and rollback destinations", async () => {
  const { resolveRoute } = await vite.ssrLoadModule("/src/navigation.ts")
  assert.deepEqual(resolveRoute("/"), { page: "legacy" })
  assert.deepEqual(resolveRoute("/work/"), { page: "work" })
  assert.deepEqual(resolveRoute("/projects"), { page: "projects" })
  assert.deepEqual(resolveRoute("/preview/journey", { base: "/preview" }), {
    page: "journey",
  })
  assert.deepEqual(
    resolveRoute("/preview/projects/caption-craft/", { base: "/preview" }),
    { page: "project", id: "caption-craft" },
  )
  assert.deepEqual(resolveRoute("/previewx/work", { base: "/preview" }), {
    page: "not-found",
  })
  assert.deepEqual(resolveRoute("/projects/foo/bar"), { page: "not-found" })
  const options = { enabled: false }
  assert.deepEqual(resolveRoute("/", options), { page: "legacy" })
  assert.deepEqual(resolveRoute("/work", options), {
    page: "redirect",
    path: "/#work",
  })
  assert.deepEqual(resolveRoute("/projects", options), {
    page: "redirect",
    path: "/#work",
  })
  assert.deepEqual(resolveRoute("/journey", options), {
    page: "redirect",
    path: "/",
  })
  assert.deepEqual(resolveRoute("/projects/caption-craft", options), {
    page: "redirect",
    path: "/#project/caption-craft",
  })
})

test("every reviewed revision has an evidence date and a specific scope", async () => {
  const { revisions } = await vite.ssrLoadModule("/src/data/revisions.ts")

  const { projectsData } = await vite.ssrLoadModule(
    "/src/data/projectsData.tsx",
  )

  assert.deepEqual(
    Object.keys(revisions).sort(),
    projectsData.map((p) => p.id).sort(),
  )

  for (const { id, contribution, evaluation } of projectsData) {
    assert.match(revisions[id].sha, /^[0-9a-f]{40}$/)

    assert.ok(
      Date.parse(revisions[id].committed) &&
        revisions[id].stage &&
        contribution &&
        evaluation,
    )
  }

  const { skillDomains, skillExamples } = await vite.ssrLoadModule(
    "/src/data/profile.ts",
  )

  for (const [name, id] of Object.entries(skillExamples)) {
    assert.ok(
      skillDomains.some((d) => d.skills.includes(name)) && revisions[id],
    )
  }
})

test("archive aperture, hinge and slow frame policy handle discontinuities", async () => {
  const { frameStress } = await vite.ssrLoadModule("/src/journey/director.ts")

  const { educationCameraAt } = await vite.ssrLoadModule(
    "/src/journey/educationCamera.ts",
  )

  const { closingCameraAt } = await vite.ssrLoadModule(
    "/src/journey/closingCamera.ts",
  )

  assert.equal(frameStress(Array(23).fill(75)), false)

  assert.equal(frameStress([...Array(22).fill(16), 100, 110]), false)

  assert.equal(frameStress([...Array(18).fill(45), ...Array(6).fill(16)]), true)

  assert.equal(educationCameraAt(1).shot, "classroom")

  assert.equal(educationCameraAt(2).shot, "senior-school")

  assert.equal(closingCameraAt(-1).glassAngle, 0 * -1)

  assert.ok(closingCameraAt(0.6).glassAngle < -90)

  for (const file of ["classroom-small.webp", "classroom.webp"])
    await access("public/journey/" + file)
})

test("publication copies and new speech match reviewed bytes", async () => {
  const { readFile } = await import("node:fs/promises")

  const { createHash } = await import("node:crypto")

  const digest = async (file) =>
    createHash("sha256")
      .update(await readFile("public/" + file))
      .digest("hex")

  for (const file of [
    "multi-hazard.pdf",
    "multi hazard.pdf",
    "Multi-Hazard-Patent-Report.pdf",
  ])
    assert.equal(
      await digest(file),
      "9eda2d6fe990d0aa6815242d779e929c2772b27571a410367097b224232e2435",
    )

  assert.equal(
    await digest("Srikar-Yalamarthi.pdf"),
    "eb12c38ba9b17b6ca89166f92f268a0479b903e2ba64fda21491c5b7731c60a1",
  )

  assert.equal(
    await digest("journey/caption-sample.wav"),
    "c06384ac00590ad85ec50f658fb735c47c25d874232a9ea480bc29a56886c720",
  )

  const { captionSample } = await vite.ssrLoadModule(
    "/src/data/captionCraft.ts",
  )

  assert.match(captionSample.transcript, /will end/)

  assert.match(captionSample.script[1], /will send/)

  assert.equal(captionSample.waveform.length, 60)
})

test("the paper insert closes the aperture at portrait and landscape aspect ratios", async () => {
  const { project } = await vite.ssrLoadModule("/src/journey/Passage.tsx")
  const { opening } = await vite.ssrLoadModule("/src/journey/camera.ts")
  for (const [width,height] of [[390,844],[1366,768],[1440,900],[1920,1080]]) {
    const at = progress => project(width,height,opening,progress)
    const positions = [0,.18,.46,.55,.88,1]
    const poses = positions.map(at)
    assert.deepEqual(positions.toReversed().map(at).reverse(),poses)
    assert.ok(poses.at(-1).l <= 0 && poses.at(-1).t <= 0)
    assert.ok(poses.at(-1).width >= width && poses.at(-1).height >= height)
    assert.ok(poses.every((p,i)=>!i || p.width > poses[i-1].width))
  }
})

test("adjacent corridor planes agree at corners and the vanishing point",async()=>{
  const {corridor}=await vite.ssrLoadModule("/src/journey/projection.ts")
  const w=1440,h=960
  for (const f of [0,.3,.75,1]){
    const faces=corridor(w,h,f).map(p=>p.slice(9,-1).split(",").map(Number))
    function project(m,x,y){
      const d=x*m[3]+y*m[7]+m[15]
      assert.ok(d>0)
      return [(x*m[0]+y*m[4]+m[12])/d,(x*m[1]+y*m[5]+m[13])/d]
    }
    for (const [i,[x,y]] of [[w,0],[w,h],[0,h],[0,0]].entries()){
      for(const t of [0,.5,1]){
        const at=m=>project(m,x*(1-t)+w*.62*t,y*(1-t)+h*.5*t)
        const a=at(faces[i]),b=at(faces[(i+1)%4])
        assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6)
      }
    }
  }
})

test("the Journey district trace matches the saved resolver output", async () => {
  const { agronexus } = await vite.ssrLoadModule("/src/data/agronexus.ts")
  const run = JSON.parse(await readFile("docs/phase-12/after/agro.json", "utf8"))
  for (const [key, value] of Object.entries(agronexus.resolver)) {
    assert.deepEqual(value, run[key])
  }
  assert.equal(run.state_key, "andhrapradesh")
  assert.equal(run.match_status, "boundary_review")
})
