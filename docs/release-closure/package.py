"""Verify and package the local candidate while keeping Phase 13 artifacts intact."""
import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

records = Path(__file__).resolve().parent
root = records.parents[1]
tmp = root / ".tmp-release-closure"
phase13 = records.parent / "phase-13"
previous = json.loads((phase13 / "release-manifest.json").read_text())


def digest(path):
    return {"bytes": path.stat().st_size, "sha256": hashlib.sha256(path.read_bytes()).hexdigest()}


def files_in(folder):
    return {
        file.relative_to(folder).as_posix(): digest(file)
        for file in sorted(folder.rglob("*")) if file.is_file()
    }


def zip_files(name, directory, files):
    archive = tmp / (name + ".zip")
    with ZipFile(archive, "w") as package:
        for file in sorted(files):
            package.writestr(ZipInfo(file, (2026, 12, 13, 0, 0, 0)),
                             (directory / file).read_bytes(), compress_type=ZIP_DEFLATED)
    with ZipFile(archive) as package:
        assert package.testzip() is None
        assert set(package.namelist()) == set(files)
    return digest(archive)


base = tmp / "candidate"
build = files_in(base)
prior = previous["builds"]["candidate"]
for entry in prior:
    if not entry.startswith("assets/") and entry != "index.html":
        assert build[entry] == prior[entry], entry
assert not any(name.endswith(".map") or name.startswith(".") for name in build)
assert sum(name.endswith(".pdf") for name in build) == 4
inputs = {name: digest(root / name) for name in previous["inputs"]}
changed = sorted(name for name, value in inputs.items() if value != previous["inputs"][name])
assert changed == ["src/data/collectionDossiers.ts", "src/journey/director.ts"], changed
for name in ["rollback-text", "rollback-legacy"]:
    folder = root / ".tmp-phase13"
    assert files_in(folder / name) == previous["builds"][name]
    assert digest(folder / (name + ".zip")) == previous["archives"][name]
summary = {
    "projectIds": previous["projectIds"],
    "builds": {**previous["builds"], "candidate": build},
    "archives": {
        **previous["archives"],
        "candidate": zip_files("candidate", base, build),
        "source-checkpoint": zip_files("source-checkpoint", root, inputs),
    },
    "inputs": inputs,
    "changedInputs": changed,
    "rollbackArchiveBase": ".tmp-phase13",
    "candidateArchiveBase": ".tmp-release-closure",
}
(records / "release-manifest.json").write_text(json.dumps(summary, indent=2) + "\n")
print(summary["archives"]["candidate"])
