"""Make review sheets with unretouched browser captures."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(".tmp-phase15b/qa")
font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 18)
for name, w, h in [("desktop", 560, 350), ("mobile", 260, 564), ("tablet", 350, 504)]:
    sheet = Image.new("RGB", (w * 2 + 32, h + 46), "#1b201a")
    labels = ImageDraw.Draw(sheet)
    for i, (file, label) in enumerate([("before", "Phase 15A · Class XII"), ("happy-valley-motion", "Phase 15B · Class XII")]):
        shot = Image.open(root / f"{name}-{file}.jpg")
        shot.thumbnail((w, h))
        x = 10 + i * (w + 10)
        labels.text((x, 8), label, font=font, fill="#fff4d8")
        sheet.paste(shot, (x, 35))
    sheet.save(root / f"{name}-comparison.jpg", quality=93)
for name, w, h in [("desktop", 371, 232), ("mobile", 228, 494)]:
    beats = [("frame", "Memory frame"), ("origins", "Akshara photograph"), ("akshara-motion", "Akshara rise"),
             ("paper-edge", "School page turn"), ("happy-valley-motion", "Happy Valley approach"), ("monument", "VIT monument"),
             ("vit-edge", "Architecture cut"), ("vit-block-motion", "Fountain pullback"), ("library", "Study desk")]
    sheet = Image.new("RGB", (3 * (w + 9), 3 * (h + 36)), "#1b201a")
    labels = ImageDraw.Draw(sheet)
    for i, (file, label) in enumerate(beats):
        shot = Image.open(root / f"{name}-{file}.jpg")
        shot.thumbnail((w, h))
        x, y = (i % 3) * (w + 9) + 4, (i // 3) * (h + 36)
        labels.text((x, y + 6), label, font=font, fill="#fff4d8")
        sheet.paste(shot, (x, y + 30))
    sheet.save(root / f"{name}-sequence.jpg", quality=92)

