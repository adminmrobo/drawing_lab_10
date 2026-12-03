# -*- coding: utf-8 -*-
"""GPT 이미지 결과(out 폴더의 PNG)를 사이트용 WebP로 바꾼다. python3 build/import_images.py <out 폴더>
가로(1536×1024)는 가운데를 16:9로 잘라 1200×675(표지는 1600×900), 세로(1024×1536)는 600×900.
설정 시트는 assets/refs/에 보관하고, 작화 선생님·사부님의 대화 얼굴을 시트에서 잘라 픽셀 얼굴로 만든다."""
import os, sys, glob
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1]
os.makedirs(os.path.join(ROOT, "assets", "img"), exist_ok=True)
n = 0
for f in sorted(glob.glob(os.path.join(src, "*.png"))):
    key = os.path.basename(f)[:-4]
    im = Image.open(f).convert("RGB"); w, h = im.size
    if key.startswith("ref_"):
        im.thumbnail((1200, 1200)); im.save(os.path.join(ROOT, "assets", "refs", key + ".png"), optimize=True); continue
    if w > h:
        nh = int(w * 9 / 16); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
        im = im.resize((1600, 900) if key.startswith("cover") else (1200, 675), Image.LANCZOS)
    else:
        im = im.resize((600, 900), Image.LANCZOS)
    im.save(os.path.join(ROOT, "assets", "img", key + ".webp"), quality=86, method=6); n += 1
def face(sheet, x0, out):
    p = os.path.join(src, sheet + ".png")
    if not os.path.exists(p):
        return
    im = Image.open(p).convert("RGB"); W, H = im.size; s = int(H * 0.33)
    c = im.crop((int(W * x0), int(H * 0.04), int(W * x0) + s, int(H * 0.04) + s))
    c.resize((48, 48), Image.LANCZOS).resize((96, 96), Image.NEAREST).save(os.path.join(ROOT, "assets", "chars", out + ".webp"), lossless=True)
face("ref_teacher_sheet", 0.56, "teacher_e01")
face("ref_master_sheet", 0.605, "master_e01")
print("webp", n)
