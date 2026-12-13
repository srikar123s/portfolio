"""Package the isolated, tested Phase 10 builds and their build inputs."""

import hashlib
import json
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


RELEASE = Path(".tmp-phase10")
VARIANTS = ("candidate", "rollback-text", "rollback-legacy")
SOURCE_DIRS = {".figma", "public", "src", "tests"}
SOURCE_FILES = {
    ".gitignore", ".mise.toml", "AGENTS.md", "CLAUDE.md", "index.html",
    "package-lock.json", "package.json", "pnpm-lock.yaml", "tsconfig.json",
    "vite.config.ts",
}


def file_info(file):
    data = file.read_bytes()
    return {"bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}


def make_zip(target, files):
    with ZipFile(target, "w", compression=ZIP_DEFLATED) as archive:
        for name, file in sorted(files.items()):
            entry = ZipInfo(name, date_time=(2026, 12, 13, 0, 0, 0))
            archive.writestr(entry, file.read_bytes(), compress_type=ZIP_DEFLATED)
    with ZipFile(target) as archive:
        assert archive.testzip() is None


source = RELEASE / "clean"
source_paths = [source / name for name in SOURCE_FILES]
for directory in SOURCE_DIRS:
    source_paths.extend(file for file in (source / directory).rglob("*") if file.is_file())
inputs = {file.relative_to(source).as_posix(): file for file in source_paths}

catalog = (source / "src/data/projectCatalog.ts").read_text(encoding="utf-8")
project_ids = list(dict.fromkeys(re.findall(r'^\s+id: "([a-z0-9-]+)"', catalog, re.MULTILINE)))
assert len(project_ids) == 15
manifest = {"baseline": "bc1c70db9b6a433e120257172ee46d272f97ba5f", "projectIds": project_ids}
manifest["inputs"] = {name: file_info(file) for name, file in sorted(inputs.items())}
manifest["builds"] = {}
archives = []
for variant in VARIANTS:
    root = RELEASE / variant
    files = {file.relative_to(root).as_posix(): file for file in root.rglob("*") if file.is_file()}
    assert "index.html" in files and "robots.txt" in files
    for name, file in files.items():
        assert name in {"index.html", "robots.txt"} or name.startswith("assets/") or "public/" + name in inputs, name
        assert not name.endswith(".map"), name
        if name.startswith("assets/"):
            assert re.fullmatch(r"[\w-]+\.(css|js|woff2)", file.name), name
    manifest["builds"][variant] = {name: file_info(file) for name, file in sorted(files.items())}
    archive = RELEASE / (variant + ".zip")
    make_zip(archive, files)
    archives.append(archive)

source_archive = RELEASE / "source-checkpoint.zip"
make_zip(source_archive, inputs)
archives.extend([source_archive, RELEASE / "original-private-bc1c70d.zip"])
manifest["archives"] = {file.name: file_info(file) for file in archives}
Path("docs/phase-10/release-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
