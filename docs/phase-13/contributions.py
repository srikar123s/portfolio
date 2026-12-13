"""Check public code history at each audited revision. Only keep linked account matches and source paths."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import subprocess

root = Path(__file__).parent / "after"
refs = json.loads((root / "revisions.json").read_text())


def get(url):
    result = subprocess.run(["curl.exe", "-fsSL", "--max-time", "35", url], capture_output=True)
    if result.returncode:
        return None
    return json.loads(result.stdout)


def history(item):
    key, row = item
    commits = "https://api.github.com/repos/srikar123s/" + row["repo"] + "/commits"
    changes = get(commits + "?sha=" + row["sha"] + "&per_page=100")
    if not changes:
        return key, {"error": "History unavailable"}
    own = [c for c in changes if (c.get("author") or {}).get("login") == "srikar123s"]
    record = dict(reviewed=len(changes), linked=len(own))
    for change in own[:6]:
        revision = get(commits + "/" + change["sha"])
        if not revision:
            break
        sources = [f["filename"] for f in revision["files"] if f["filename"].endswith((".py", ".tsx", ".js", ".jsx", ".ts", ".sol", ".dart", ".kt", ".html")) and f["status"] != "removed" and "node_modules" not in f["filename"]]
        if sources:
            record.update(commit=change["sha"], examples=sources[:8])
            break
    return key, record


with ThreadPoolExecutor(max_workers=3) as pool:
    data = dict(pool.map(history, refs.items()))
(root / "authorship.json").write_text(json.dumps(data, indent=2))
print({k: v.get("linked") for k, v in data.items()})
