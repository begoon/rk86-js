# Draws the caption strips for tools/record.ts, which runs it with
#   uv run --with pillow python captions.py <job.json>
# job.json: {"dir", "width", "height", "font"?, "captions": [...]}
# Every caption becomes <dir>/<n>.raw, RGBA pixels.
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFont

FONTS = [
    "/System/Library/Fonts/Menlo.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    "/usr/share/fonts/TTF/DejaVuSansMono.ttf",
    "C:/Windows/Fonts/consola.ttf",
]

job = json.load(open(sys.argv[1], encoding="utf-8"))
path = job.get("font") or next((f for f in FONTS if os.path.exists(f)), None)
if not path:
    sys.exit("no caption font found, pass one with --font")
width, height = job["width"], job["height"]
font = ImageFont.truetype(path, 22)
for n, text in enumerate(job["captions"]):
    strip = Image.new("RGBA", (width, height), (28, 34, 46, 255))
    draw = ImageDraw.Draw(strip)
    length = draw.textlength(text, font=font)
    if length > width - 20:
        sys.exit(f"caption does not fit, {length:.0f} of {width - 20} pixels: {text}")
    draw.text(((width - length) / 2, 14), text, font=font, fill=(255, 214, 102, 255))
    with open(os.path.join(job["dir"], f"{n}.raw"), "wb") as out:
        out.write(strip.tobytes())
