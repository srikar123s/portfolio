"""Run the public preprocessing function on its own boundary-split test input."""
import sys, subprocess, json
from pathlib import Path
repo=Path('../AgroNexus-AI')
rev=json.loads(Path('docs/phase-12/after/revisions.json').read_text())['agronexus-ai']['sha']
subprocess.run(['git','-C',repo,'diff','--exit-code',rev,'--','src/preprocessing.py','tests/test_intelligent_crop_recommender.py'],check=True)
sys.path.insert(0,str(repo))
from src.preprocessing import resolve_district_scope
out=resolve_district_scope("Andhra Pradesh","Kakinada")
assert out["match_status"]=="boundary_review" and out["district_candidates"]==("kakinada",)
Path("docs/phase-12/after/agro.json").write_text(json.dumps(out,indent=2))
