"""Export education stills and the near oak jamb from the approved plates."""

from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public" / "journey"

for name in ("school", "university", "library"):
    with Image.open(HERE / "masters" / f"{name}.png") as source:
        image = source.convert("RGB")
        image.resize((1200, 800), Image.Resampling.LANCZOS).save(
            PUBLIC / f"{name}.webp", quality=83, method=6
        )
        image.resize((768, 512), Image.Resampling.LANCZOS).save(
            PUBLIC / f"{name}-small.webp", quality=81, method=6
        )
        if name == "school":
            image.crop((462, 0, 568, 1024)).save(
                PUBLIC / "oak-jamb.webp", quality=87, method=6
            )
