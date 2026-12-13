"""Build responsive WebP derivatives for the AgroNexus horizon."""

from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public" / "journey"

with Image.open(HERE / "masters/farm-horizon.png") as source:
    for name, size in [("farm-horizon", (1440, 749)), ("farm-horizon-small", (768, 399))]:
        source.convert("RGB").resize(size, Image.Resampling.LANCZOS).save(
            PUBLIC / f"{name}.webp", quality=84, method=6
        )
