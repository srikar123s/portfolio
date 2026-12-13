"""Rebuild the approved crops with Pillow's WebP encoder. Run from any directory."""

from pathlib import Path
from PIL import Image


HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public" / "journey"

def projected_plate(source):
    """Bake the distant view of the very same insert used by the live camera."""
    with Image.open(HERE / "masters" / f"{source}.png") as master:
        image = master.convert("RGB")
    if source == "paper":
        # Reference the warm unshadowed paper in the mount. Keep shadow detail.
        bands = [band.point(lambda v, d=lift: min(255, v + d))
                 for band, lift in zip(image.split(), (8, 5, 3))]
        return Image.merge("RGB", bands)
    box = (866, 534, 1019, 636) if source == "workspace" else (659, 292, 1289, 712)
    inset = projected_plate("paper").resize((box[2]-box[0], box[3]-box[1]), Image.Resampling.LANCZOS)
    image.paste(inset, box)
    return image


def export(source, name, *, crop=None, width=None, quality=85):
    image = projected_plate(source)
    if crop:
        image = image.crop(crop)
    if width:
        image = image.resize((width, round(width * image.height / image.width)), Image.Resampling.LANCZOS)
    image.save(PUBLIC / f"{name}.webp", quality=quality, method=6)


if __name__ == "__main__":
    PUBLIC.mkdir(parents=True, exist_ok=True)
    export("workspace", "desk-wide")
    export("workspace", "desk-small", width=960)
    export("workspace", "desk-mobile", crop=(230, 245, 1290, 1000), width=736)
    # Only archive-mat material is inside this tile. Its inset is registered
    # against the wide master's physical bevel by the camera director.
    export("mount", "mat-detail", crop=(582, 215, 1364, 797), quality=88)
    export("paper", "leaf-light", quality=85)
    export("paper", "leaf-light-small", width=768)
