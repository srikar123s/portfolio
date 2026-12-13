"""Export the workspace and register the landscape to the monitor aspect."""

from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public" / "journey"

with Image.open(HERE / "masters/creator-desk.png") as source:
    for name, size in [("creator-desk", (1440, 960)), ("creator-desk-small", (768, 512))]:
        source.convert("RGB").resize(size, Image.Resampling.LANCZOS).save(
            PUBLIC / f"{name}.webp", quality=85, method=6
        )

with Image.open(HERE / "masters/field-preview.png") as source:
    height = round(source.width * 348 / 669)
    image = source.convert("RGB").crop((0, 65, source.width, 65 + height))
    image.resize((1200, round(1200 * 348 / 669)), Image.Resampling.LANCZOS).save(
        PUBLIC / "field-preview.webp", quality=84, method=6
    )
